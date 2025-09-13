const mongoose = require('mongoose');

const discountTimerSchema = new mongoose.Schema({
    endFirstDiscount: {
        type: Date,
        required: true,
    },
    endLastDiscount: {
        type: Date,
        required: false,
    },
    trackCookie: {
        type: String,
        ref: 'Track',
        localField: 'trackCookie',
        foreignField: 'trackCookie',
        required: true,
    },
}, {
    timestamps: true,
});

const DiscountTimer = mongoose.model('DiscountTimer', discountTimerSchema);

module.exports = DiscountTimer;