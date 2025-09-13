// each user must have a single current cart. This cart will contain products along with their quantity.
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const logger = require('../logger/logger.js');

const { ValidationError } = require('../errors/errors.js');

const { FREE_SHIPPING_THRESHOLD, DISCOUNT_MID_THRESHOLD, DISCOUNT_LAST_THRESHOLD, SHIPPING_COST, MID_THRESHOLD_DISCOUNT_AMOUNT, LAST_THRESHOLD_DISCOUNT_AMOUNT } = require('../config/environment.js');

const { hasDiscount } = require('../modules/discount/discount.js');

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null,
    },
    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: [true, 'Product is required'],
            },
            quantity: {
                type: Number,
                required: [true, 'Quantity is required'],
                default: 1,
            },
            bundledProducts: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                }
            ]
        }, {
            timestamps: true,
        }
    ],
    coupon: {
        type: String,
        ref: 'Coupon',
        required: false,
    },
    bought: {
        type: Boolean,
        default: false,
    },
    trackCookie: {
        type: String,
        ref: 'Track',
        localField: 'trackCookie',
        foreignField: 'trackCookie',
        default: null,
    }
}, {
    timestamps: true,
});

cartSchema.methods.getFinalPrice = async function (trackCookie = null) {
    logger.verbose('Entering getFinalPrice');

    const discounted = await hasDiscount(trackCookie)

    const products = this.products;

    const totalPrice = Number(products.reduce((total, product) => {
        let price;
        if (discounted) {
            price = product.product.discountedPrice !== undefined ? Number(product.product.discountedPrice) : Number(product.product.price);
        } else {
            price = Number(product.product.price) ?? Number(product.product.discountedPrice);
        }
        return total + (price * product.quantity);
    }, 0).toFixed(2))

    const cartMinusBundle = Number(products.reduce((total, product) => {
        if ((product.product.bundle && product.product.bundle.amount >= 2) || product.product.slug === "16'li-sipsirin-koleksiyon") {
            return total;
        }

        let price;
        if (discounted) {
            price = product.product.discountedPrice !== undefined ? Number(product.product.discountedPrice) : Number(product.product.price);
        } else {
            price = Number(product.product.price) ?? Number(product.product.discountedPrice);
        }

        return total + (price * product.quantity);
    }, 0).toFixed(2))

    let finalPrice = totalPrice;

    // if (cartMinusBundle >= DISCOUNT_LAST_THRESHOLD) {
    //     finalPrice = totalPrice - LAST_THRESHOLD_DISCOUNT_AMOUNT;
    // } else if (cartMinusBundle >= DISCOUNT_MID_THRESHOLD) {
    //     finalPrice = totalPrice - MID_THRESHOLD_DISCOUNT_AMOUNT;
    // } else 
    if (totalPrice <= FREE_SHIPPING_THRESHOLD) {
        finalPrice = totalPrice + SHIPPING_COST;
    }

    logger.verbose('Exiting getFinalPrice');
    return finalPrice;
}

const productCouponViable = (product, coupon) => {
    const couponInclusive = coupon.category.inclusive;
    const couponCategories = coupon.category.categories;
    const productCategories = product.product.categories;

    if (!coupon.category) {
        return true;
    }

    if (couponInclusive) {
        return productCategories.some(_ => couponCategories.includes(_.category));
    } else {
        return !productCategories.some(_ => couponCategories.includes(_.category));
    }
}

const getViableProductSlugsArray = (products, coupon) => {
    const discountViableProducts = [];
    products.forEach(product => {
        if (productCouponViable(product, coupon) && discountViableProducts.indexOf(product.product.slug) === -1) {
            discountViableProducts.push(product.product.slug);
        }
    });
    return discountViableProducts;
}

cartSchema.methods.calculateDiscountedTotal = async function (coupon, trackCookie = null) {
    logger.verbose('Entering calculateDiscountedTotal');
    if (!coupon || coupon.isExpired()) {
        throw new ValidationError(`Coupon with code ${coupon.code} does not exist or is expired`);
    }

    const cart = this;
    let total = await cart.getFinalPrice(trackCookie);

    if ((coupon.code === "1111" || coupon.code === "KGK" || coupon.code === "HELLO") && total < 499) {
        throw new ValidationError("Kuponunuz 499 TL altı siparişlerde kullanılamaz.")
    }

    if (!coupon.category) {
        if (coupon.discountType === 'percentage') {
            // if coupon does not specify categories
            total = total - total * Number(coupon.discount) / 100;
        } else if (coupon.discountType === 'fixed') {
            // if coupon does not specify categories
            total = total - Number(coupon.discount);
        }
        logger.verbose('Exiting calculateDiscountedTotal');
        return Math.floor(Number(total))
    }

    let discountViableProducts = getViableProductSlugsArray(cart.products, coupon);
    let productPriceMap = {};

    const discounted = await hasDiscount(trackCookie)

    if (coupon.discountType === 'percentage') {
        cart.products.forEach(product => {
            if (discountViableProducts.includes(product.product.slug)) {
                let price;
                if (discounted) {
                    price = product.product.discountedPrice !== undefined ? Number(product.product.discountedPrice) : Number(product.product.price);
                } else {
                    price = Number(product.product.price) ?? Number(product.product.discountedPrice);
                }

                if (!productPriceMap[product.product.slug]) {
                    productPriceMap[product.product.slug] = price - price * Number(coupon.discount) / 100;
                }
                logger.debug(`Product ${product.product.slug} price is ${price} and discounted price is ${productPriceMap[product.product.slug]}`);
            } else {
                let price = product.product.discountedPrice !== undefined ? Number(product.product.discountedPrice) : Number(product.product.price);
                productPriceMap[product.product.slug] = price;
            }
        });
    } else if (coupon.discountType === 'fixed') {
        if (discountViableProducts.length !== 0) {
            total = total - Number(coupon.discount);
        } else {
            throw new ValidationError(`Kupona uygun olmayan ürünler sepetinizde bulunuyor.`);
        }
        logger.verbose('Exiting calculateDiscountedTotal');
        return Math.floor(Number(total))
    }

    logger.debug(`Product price map: ${JSON.stringify(productPriceMap)}`);

    total = cart.products.reduce((total, product) => {
        logger.debug('Product: ' + JSON.stringify(product.product.slug) + " quantity: " + product.quantity);
        return total + productPriceMap[product.product.slug] * product.quantity;
    }, 0);

    logger.verbose('Exiting calculateDiscountedTotal');
    return Math.floor(Number(total))
};

cartSchema.pre(['findOne', 'find', 'findById'], function (next) {
    this.populate('products.bundledProducts');
    this.populate('products.product');
    if (this.coupon) {
        this.populate('coupon');
    }
    next();
});

const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;