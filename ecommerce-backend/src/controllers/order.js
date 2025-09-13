const crypto = require('crypto')
const logger = require('../logger/logger')
const Order = require('../models/order')
const Cart = require('../models/cart')
const Coupon = require('../models/coupon')
const Product = require('../models/product')
const { ValidationError } = require('../errors/errors')
const axios = require('axios')
const { BASIT_KARGO_TOKEN, MERCHANT_KEY, MERCHANT_SALT, TEST_MODE, NODE_ENV, FREE_ROSE_THRESHOLD, FREE_MYSTERY_GIFT_THRESHOLD } = require('../config/environment')
const isValidObjectId = require('../validation/isValidObjectId')
const { createStockMountOrder } = require('../modules/stockmount/createOrder')
const { sendPurchaseConfirmationEmail } = require('../modules/email/purchaseConfirmation')
const { trackOrderInKlaviyo } = require('../modules/klaviyo/track')
const { createOrder: createKolaybiOrder } = require('../modules/kolaybi/orders')

const createOrder = async (req, res, next) => {
  // called on POST /api/orders, creates a new order right before directing users to payment page
  logger.verbose('Entering createOrder');
  try {
    const { email, name, surname, phone, giftee, district, city, country, address, zipCode, ip, merchant_oid, test_mode, payment_amount, paymentMethod, customer_note, coupon, freeShipping } = req.body;
    const cartId = req.session_id;
    const existingOrder = await Order.findOne({ merchant_oid });
    if (existingOrder) {
      throw new ValidationError(`Order with this merchant_oid ${merchant_oid} already exists`);
    }
    const order = new Order({ cart: cartId, ip, merchant_oid, email, name, surname, phone, customer_note, giftee, district, city, country, address, zipCode, payment_amount, payment_type: paymentMethod, status: 'pending', test_mode: test_mode === 1 ? true : false, freeShipping });
    await order.save();

    // set bought property of cart to true, and set the coupon if there is one
    const cart = await Cart.findByIdAndUpdate(cartId, { coupon, user: req?.user?._id, bought: paymentMethod === "eft" ? true : false }, { new: true });

    // update the usageCount of the coupon
    if (coupon) {
      await Coupon.findOneAndUpdate({ code: coupon }, { $inc: { usageCount: 1 } });
      logger.verbose(`Coupon with code ${coupon} usageCount incremented`);
    }

    // DECREASING THE STOCK DOES NOT WORK! probably cuz its findbyid but is passing the whole object
    // await Product.findByIdAndUpdate({ _id: cart.products[0].product._id }, { $dec: { stock: 1 } });
    // logger.verbose(`Product with _id ${cart.products[0].product} stock decreased - Seems not to work yet though`);

    logger.info(`New order created successfully. order._id: ${JSON.stringify(order._id)}`);
    res.status(201).send({ order: order.toJSON() });
  } catch (error) {
    next(error);
  }
};

const receivePaytrNotification = async (req, res, next) => {
  // ÖNEMLİ UYARILAR!
  // 1) Bu sayfaya oturum (SESSION) ile veri taşıyamazsınız. Çünkü bu sayfa müşterilerin yönlendirildiği bir sayfa değildir.
  // 2) Entegrasyonun 1. ADIM'ında gönderdiğniz merchant_oid değeri bu sayfaya POST ile gelir. Bu değeri kullanarak
  // veri tabanınızdan ilgili siparişi tespit edip onaylamalı veya iptal etmelisiniz.
  // 3) Aynı sipariş için birden fazla bildirim ulaşabilir (Ağ bağlantı sorunları vb. nedeniyle). Bu nedenle öncelikle
  // siparişin durumunu veri tabanınızdan kontrol edin, eğer onaylandıysa tekrar işlem yapmayın. Örneği aşağıda bulunmaktadır.

  logger.verbose('Entering receivePaytrNotification');

  try {
    var callback = req.body;
    // POST değerleri ile hash oluştur.
    const paytr_token = callback.merchant_oid + MERCHANT_SALT + callback.status + callback.total_amount;
    var token = crypto.createHmac('sha256', MERCHANT_KEY).update(paytr_token).digest('base64');

    // Oluşturulan hash'i, paytr'dan gelen post içindeki hash ile karşılaştır (isteğin paytr'dan geldiğine ve değişmediğine emin olmak için)
    // Bu işlemi yapmazsanız maddi zarara uğramanız olasıdır.

    if (callback.test_mode && NODE_ENV === 'production') {
      logger.info('PayTR test mode notification received.');
      res.send('OK');
      return;
    }


    if (token != callback.hash) {
      throw ValidationError(`Invalid hash: ${token} - ${callback.hash}`);
    }

    if (callback.status == 'success') {
      const order = await Order.findOneAndUpdate({ merchant_oid: callback.merchant_oid }, { status: 'paid', bought: true, total_amount: callback.total_amount, payment_type: callback.payment_type }, { new: true }).populate({
        path: 'cart',
        populate: {
          path: 'products.product',
          model: 'Product'
        }
      });
      logger.info(`Order with merchant_oid ${callback.merchant_oid} updated successfully after PayTR notification with status success. order._id: ${JSON.stringify(order)}`);

      if (!order) {
        throw new ValidationError(`Order with merchant_oid ${callback.merchant_oid} does not exist`);
      }

      if (order.payment_type === 'card' && order.status === 'paid' && order.emailSent != true && NODE_ENV === "production") { // first two checks sound useless
        await onSetToPaid(order, callback.merchant_oid);
      }

      // when handling real stock, must also check bundle products
      decreaseFakeStock(order);

      // set bought property of cart to true
      const cart = await Cart.findById(order.cart);
      cart.bought = true;
      cart.save();
    } else if (callback.status === "failed") {
      const order = await Order.findOneAndUpdate({ merchant_oid: callback.merchant_oid }, { status: 'failed', failed_reason_message: callback.failed_reason_message ?? null }, { new: true });
      if (order) {
        logger.info(`Order with merchant_oid ${callback.merchant_oid} updated successfully after PayTR notification with status failed. order._id: ${JSON.stringify(order)}`);
      } else {
        throw new ValidationError(`Order with merchant_oid ${callback.merchant_oid} does not exist`);
      }
    } else {
      throw new ValidationError(`Invalid status: ${callback.status}`);
    }

    res.send('OK');
  } catch (error) {
    next(error);
  }

}

const decreaseFakeStock = async (order) => {
  const _order = await Order.findById(order._id).populate({
    path: 'cart',
    populate: {
      path: 'products.product',
      model: 'Product'
    }
  });

  Product.find({ _id: { $in: _order.cart.products.map(p => p.product) } }).then(products => {
    products.forEach(product => {
      const oldFakeStock = product.fakeStock;
      if (product.fakeStock) {
        product.fakeStock -= _order.cart.products.find(p => p.product._id.toString() === product._id.toString()).quantity;
        if (product.fakeStock < 2) {
          product.fakeStock = 2;
        }
        logger.verbose(`Product with _id ${product._id} fakeStock decreased from ${oldFakeStock} to ${product.fakeStock}`);
        product.save();
      }
    });
  });
}

const receiveBasitKargoNotification = async (req, res, next) => {
  // {
  //   "id": "CTO-CGX-ICX",
  //   "barcode": “6461442311",
  //   "status": "READY_TO_SHIP",
  //   "handler": {
  //     "name": "Sürat Kargo",
  //     "code": "SURAT",
  //     "logo": "surat.png"
  //   },
  //   "handlerShipmentCode": null
  // }
  try {
    const callback = req.body;
    const { id, barcode, status, handler, handlerShipmentCode } = callback;

    logger.debug(`Received BasitKargo notification: ${JSON.stringify(callback)}`);

    if (!id) {
      throw new ValidationError('id is required');
    }

    const order = await Order.findOneAndUpdate(
      { basit_kargo_id: id },
      { status: status === "READY_TO_SHIP" ? "paid" : status === "SHIPPED" || status === "OUT_FOR_DELIVERY" ? "inShipment" : status === "COMPLETED" ? "delivered" : "cancelled", track_no: handlerShipmentCode ?? null },
      { new: true }
    ).populate({
      path: 'cart',
      populate: {
        path: 'products.product',
        model: 'Product'
      }
    });

    if (order.status === "delivered" && !order.sentToStockMount && !order.sentToKolayBi) {
      await onSetToDelivered(order);
    }

    if (!order) {
      throw new ValidationError(`Order with basit_kargo_id ${id} does not exist`);
    }

    logger.info(`Order with basit_kargo_id ${id} updated successfully. order._id: ${JSON.stringify(order._id)}`);
    res.send('OK');
  } catch (error) {
    next(error);
  }
}

const onSetToPaid = async (order, merchant_oid = null) => {
  await createBasitKargoShipment(merchant_oid ?? order.merchant_oid);
  // now sending the emails from klaviyo
  // await sendPurchaseConfirmationEmail(order);
  try {
    await trackOrderInKlaviyo(order)
  } catch (error) {
    logger.error(`Error tracking order in Klaviyo: ${error.message}`);
  }
}

const onSetToDelivered = async (order) => {
  if (NODE_ENV !== "production") {
    return;
  }

  const stockMountResponse = await createStockMountOrder(order)
  logger.verbose(`onSetToDelivered StockMount response : ${JSON.stringify(stockMountResponse)}`);
  const kolaybiResponse = await createKolaybiOrder(order)
  logger.verbose(`onSetToDelivered KolayBi response : ${JSON.stringify(kolaybiResponse)}`);
}

const createBasitKargoShipment = async (merchant_oid) => {
  logger.verbose('Entering createBasitKargoShipment with merchant_oid: ' + merchant_oid);
  try {
    const order = await Order.findOne({ merchant_oid })
      .populate({
        path: 'cart',
        populate: {
          path: 'products.product',
          model: 'Product'
        }
      });

    if (!order) {
      throw new ValidationError(`Order with this merchant_oid does not exist: ${merchant_oid}`);
    }

    const items = [];

    function findItemByCode(items, code) {
      return items.find(item => item.code.toString() === code.toString());
    }

    order.cart.products.forEach(product => {
      if (product.bundledProducts && product.bundledProducts.length > 1) {
        // add each item in the bundle to basitkargo
        product.bundledProducts.forEach(bundledProduct => {
          let existingItem = findItemByCode(items, bundledProduct._id);
          if (existingItem) {
            existingItem.quantity += product.quantity;
          } else {
            items.push({
              name: bundledProduct.name,
              code: bundledProduct._id,
              quantity: product.quantity
            });
          }
        });
      } else {
        let existingItem = findItemByCode(items, product.product._id);
        if (existingItem) {
          existingItem.quantity += product.quantity;
        } else {
          items.push({
            name: product.product.name,
            code: product.product._id,
            quantity: product.quantity
          });
        }
      }
    })

    if (Number(order.payment_amount) / 100 > FREE_ROSE_THRESHOLD || order?.cart?.coupon === "HELLO") {
      // add a free rose to the shipment
      const hazirGul = await Product.findOne({ slug: 'hazir-gul' })

      let existingItem = findItemByCode(items, hazirGul._id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        items.push({
          name: hazirGul.name,
          code: hazirGul._id,
          quantity: 1
        });
      }
    }
    if (Number(order.payment_amount) / 100 > FREE_MYSTERY_GIFT_THRESHOLD) {
      // add a free mystery gift to the shipment
      const gizemliAksesuar = await Product.findOne({ slug: 'gizemli-aksesuar' });
      let existingItem = findItemByCode(items, gizemliAksesuar._id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        items.push({
          name: gizemliAksesuar.name,
          code: gizemliAksesuar._id,
          quantity: 1
        });
      }
    }

    const result = await axios.post('https://basitkargo.com/api/v2/order', {
      content: {
        name: order.name + ' ' + order.surname,
        code: order.order_no,
        items: items,
        packages: [{
          height: 0,
          width: 0,
          depth: 0,
          weight: 0,
        }]
      },
      client: {
        name: order.name + ' ' + order.surname,
        phone: order.phone,
        city: order.city,
        town: order.district,
        address: order.address
      },
      collect: 0
    }, {
      headers: {
        Authorization: `Bearer ${BASIT_KARGO_TOKEN}`
      },
    });

    order.basit_kargo_id = result.data.id;
    order.save();

    logger.info(`BasitKargo shipment created successfully.`);
  } catch (error) {
    logger.error('error in createBasitKargoShipment:', error)
  }
};

const getPagedOrders = async (req, res, next) => {
  logger.verbose('Entering getPagedOrders');
  try {
    let { page, limit, search, pending, notes, giftee, couponed } = req.query;

    // Parse and validate query parameters
    page = parseInt(page, 10);
    limit = parseInt(limit, 10);

    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 10;
    if (limit > 100) limit = 100;

    const skip = (page - 1) * limit;

    let searchQuery = {};

    // Add search conditions
    if (search) {
      if (search.includes('#')) {
        searchQuery.order_no_string = { $regex: search, $options: 'i' };
      } else {
        searchQuery.$or = [
          { name: { $regex: search, $options: 'i' } },
          { surname: { $regex: search, $options: 'i' } },
          { payment_type: { $regex: search, $options: 'i' } },
          { 'cart.products.product.name': { $regex: search, $options: 'i' } },
          { order_no_string: { $regex: search, $options: 'i' } },
          { phone: { $regex: search, $options: 'i' } },
        ];
      }
    }

    // Add status filter
    if (pending === 'true') {
      searchQuery.status = 'pending';
    }

    // Add filter for orders with notes
    if (notes === 'true') {
      searchQuery.customer_note = { $exists: true, $nin: ['', null] };
    }

    if (giftee === 'true') {
      searchQuery.giftee = { $exists: true, $nin: ['', null] };
    }

    // Totally different flow if there is a coupon
    if (couponed === 'true') {
      const allItems = await Order.find(searchQuery)
        .sort({ createdAt: -1 })
        .lean()
        .populate({
          path: 'cart',
          populate: {
            path: 'products.product',
            model: 'Product'
          }
        });

      const filteredItems = allItems.filter(order =>
        order.cart &&
        order.cart.coupon &&
        order.cart.coupon !== ''
      );

      const total = filteredItems.length;
      const items = filteredItems.slice(skip, skip + limit);
      const totalPages = Math.ceil(total / limit);

      logger.info(`Got ${items.length} orders with coupons. Total: ${total}, Page: ${page}, Limit: ${limit}, TotalPages: ${totalPages}`);
      return res.send({
        items,
        meta: { total, page, limit, totalPages }
      });
    }

    const [items, total] = await Promise.all([
      Order.find(searchQuery)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .populate({
          path: 'cart',
          populate: {
            path: 'products.product',
            model: 'Product'
          },
        }),
      Order.countDocuments(searchQuery)
    ]);

    const totalPages = Math.ceil(total / limit);

    // Handle out-of-range page numbers
    if (page > totalPages) {
      logger.warn(`Page ${page} is out of range. Total pages: ${totalPages}`);
      return res.send({
        items: [],
        meta: { total, page, limit, totalPages }
      });
    }

    logger.info(`Got ${items.length} orders. Total: ${total}, Page: ${page}, Limit: ${limit}, TotalPages: ${totalPages} Search: ${search}`);
    return res.send({
      items,
      meta: { total, page, limit, totalPages }
    });
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  logger.verbose('Entering updateOrderStatus');
  try {
    const { _id, status } = req.body;

    if (!isValidObjectId(_id)) {
      throw new ValidationError('Invalid _id');
    }

    if (!status) {
      throw new ValidationError('status is required');
    }

    if (!['pending', 'failed', 'paid', 'inShipment', 'delivered', 'cancelled'].includes(status)) {
      throw new ValidationError('Invalid status');
    }

    const order = await Order.findById(_id).populate({
      path: 'cart',
      populate: {
        path: 'products.product',
        model: 'Product'
      }
    });

    if (!order) {
      throw new ValidationError('Order not found:' + _id);
    }

    if (order.payment_type === 'eft' && status === 'paid' && order.status == 'pending') {
      // Havale/EFT ödemeleri için kargo oluştur
      if ((NODE_ENV === "production" && order.emailSent != true) || TEST_MODE === 1) {
        await onSetToPaid(order);
      }
      decreaseFakeStock(order);
      const cart = await Cart.findById(order.cart);
      cart.bought = true;
      cart.save();
    }

    order.status = status;

    if (status === 'delivered' && !order.sentToStockMount && !order.sentToKolayBi) {
      await onSetToDelivered(order);
    }

    await order.save();

    logger.info(`Order with _id ${_id} updated successfully. order._id: ${JSON.stringify(order._id)}`);
    return res.send(order);
  } catch (error) {
    next(error);
  }
}

const getOrderByMerchantOid = async (req, res, next) => {
  logger.verbose('Entering getOrderByMerchantOid');
  try {
    const { merchant_oid } = req.params;
    const order = await Order.findOne({ merchant_oid })
      .populate({
        path: 'cart',
        populate: {
          path: 'products.product',
          model: 'Product'
        }
      });

    logger.info(`Got order with merchant_oid ${merchant_oid}`);
    return res.send(order);
  }
  catch (error) {
    next(error);
  }
}

const getOrdersByDate = async (req, res, next) => {
  logger.verbose('Entering getOrdersByDate');
  try {
    let query = {};

    const { startDate, endDate } = req.query;

    // Helper function to adjust to Turkey's timezone (UTC+3)
    const toTurkeyTime = (date) => {
      if (!date) return null;
      // Create a UTC date from the input
      const utcDate = new Date(date);
      // Adjust hours for Turkey (UTC+3)
      return new Date(utcDate.getTime() + 3 * 60 * 60 * 1000);
    };

    // Parse and adjust dates
    let start = startDate ? toTurkeyTime(startDate) : null;
    let end = endDate ? toTurkeyTime(endDate) : null;

    if ((startDate && isNaN(start.getTime())) || (endDate && isNaN(end.getTime()))) {
      return res.status(400).json({ error: 'Invalid date format. Please use YYYY-MM-DD.' });
    }

    if (start || end) {
      query.createdAt = {};

      if (start && end) {
        if (start.toDateString() === end.toDateString()) {
          // Same day
          query.createdAt.$gte = new Date(start.setHours(0, 0, 0, 0));
          query.createdAt.$lt = new Date(start.getTime() + 24 * 60 * 60 * 1000);
        } else {
          // Different days
          query.createdAt.$gte = new Date(start.setHours(0, 0, 0, 0));
          query.createdAt.$lt = new Date(end.setHours(24, 0, 0, 0));
        }
      } else if (start) {
        // Only startDate is provided
        query.createdAt.$gte = new Date(start.setHours(0, 0, 0, 0));
      } else if (end) {
        // Only endDate is provided
        query.createdAt.$lte = new Date(end.setHours(23, 59, 59, 999));
      }
    }

    query.status = { $in: ["paid", "delivered", "inShipment"] };

    const orders = await Order.find(query).populate({
      path: 'cart',
      populate: {
        path: 'products.product',
        model: 'Product'
      }
    });

    // Adjust createdAt dates to Turkey time before sending to frontend
    const adjustedOrders = orders.map(order => ({
      ...order.toObject(),
      createdAt: new Date(order.createdAt.getTime() + 3 * 60 * 60 * 1000) // Adjust to Turkey time
    }));

    res.json(adjustedOrders);
    logger.verbose(`Got ${orders.length} orders between ${startDate} and ${endDate}`);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  receiveBasitKargoNotification,
  receivePaytrNotification,
  createBasitKargoShipment,
  createOrder,
  getPagedOrders,
  updateOrderStatus,
  getOrderByMerchantOid,
  getOrdersByDate,
}
