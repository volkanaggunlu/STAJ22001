const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const logger = require('../logger/logger');

const { TEST_MODE }= require('../config/environment');

const orderSchema = new mongoose.Schema({
    order_no: {
        type: Number,
        unique: true
    },
    cart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cart',
        required: true,
    },
    merchant_oid: {
        type: String,
        required: true,
    },
    status: { // pending, failed, paid, inShipment, delivered, cancelled
        type: String,
        required: true,
    },
    track_no: {
        type: String,
        required: false,
    },
    basit_kargo_id: {
        type: String,
        required: false,
    },
    ip: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
    },
    emailSent: {
        type: Boolean,
        required: false,
    },
    giftee: {
        type: String,
        required: false,
    },
    payment_amount: {
        type: Number,
        required: true,
    },
    payment_type: { // "card" or "eft"
        type: String,
        required: true,
    },
    test_mode: {
        type: Boolean,
        required: true,
        default: false,
    },
    total_amount: {
        type: Number,
        required: false,
    },
    name: {
        type: String,
        required: true,
    },
    surname: {
        type: String,
        required: true,
    },
    sentToStockMount: {
        type: Boolean,
        required: false,
    },
    sentToKolayBi: {
        type: Boolean,
        required: false,
    },
    customer_note: {
        type: String,
        required: false,
    },
    address: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        required: true,
    },
    district: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    zipCode: {
        type: String,
        required: false,
    },
    phone: {
        type: String,
        required: true,
    },
    order_no_string: {
        type: String,
        required: false,
    },
    freeShipping: {
        type: Boolean,
        required: false,
    },
    failed_reason_message: {
        type: String,
        required: false,
    }
}, {
    timestamps: true,
});

// Probably not necessary
// orderSchema.index({ order_no_string: 1 });
// orderSchema.index({ name: 1 });
// orderSchema.index({ surname: 1 });
// orderSchema.index({ payment_type: 1 });
// orderSchema.index({ 'cart.products.product.name': 1 });
// orderSchema.index({ phone: 1 });

orderSchema.plugin(AutoIncrement, { inc_field: 'order_no', start_seq: 22000 });

orderSchema.post('save', function(doc, next) {
    if (!doc.order_no_string && doc.order_no) {
        doc.order_no_string = doc.order_no.toString()
        doc.save();
    }
    logger.debug('Order saved successfully: (post)' + JSON.stringify(doc));
    next();
});

orderSchema.pre(['find', 'findOne', 'findById', 'countDocuments'], function (next) {
    // if ( !TEST_MODE ) {
    //     this.where({ test_mode: false });
    // }
    next();
});


const Order = mongoose.model('Order', orderSchema);

module.exports = Order;