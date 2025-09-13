const mongoose = require('mongoose');
const { TIMEZONE_OFFSET } = require('../config/environment');

const reviewSchema = new mongoose.Schema({
    productSlug: {
        type: String,
        ref: 'Product',
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    nameDisplayType: {
        type: String,
        required: true,
        enum: ['full', 'first', 'initials', 'anonymous'],
        default: 'first',
    },
    email: {
        type: String,
        required: true,
    },
    source: {
        type: String,
        enum: ['native', 'trendyol', 'hepsiburada', 'amazon', 'other'],
        default: 'native',
    },
    displayTime: {
        type: Date,
        default: new Date() + TIMEZONE_OFFSET * 60 * 1000,
    },
    show: {
        type: Boolean,
        default: true,
    },
    deleted: {
        type: Boolean,
        default: false,
    },
    rating: {
        type: Number,
        required: true,
    },
    title: {
        type: String,
        required: false,
    },
    review: {
        type: String,
        required: true,
    },
    media: {
        type: String,
    },
}, {
    timestamps: true,
});

reviewSchema.pre(['find', 'findOne', 'findById', 'countDocuments'], function (next) {
    this.where({ deleted: { $ne: true } });
    next();
});

const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;
