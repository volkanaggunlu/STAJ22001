const express = require('express');
const logger = require('../logger/logger')
const { createOrder, receivePaytrNotification, receiveBasitKargoNotification, updateOrderStatus, getOrderByMerchantOid, getOrdersByDate } = require('../controllers/order')
const auth = require('../middleware/auth')
const authAdmin = require('../middleware/authAdmin')
const { getPagedOrders } = require('../controllers/order')

const router = express.Router();

router.post('/', auth, createOrder);
router.post('/paytr-notification', receivePaytrNotification);
router.post('/basitkargo', receiveBasitKargoNotification);
router.get('/', authAdmin, getPagedOrders)
router.post('/update-status', authAdmin, updateOrderStatus);
router.get('/get/:merchant_oid', auth, getOrderByMerchantOid)
router.get('/get-by-date', authAdmin, getOrdersByDate)

logger.info('Order routes enabled');

module.exports = router;