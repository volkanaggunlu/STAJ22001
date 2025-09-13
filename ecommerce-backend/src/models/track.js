const mongoose = require('mongoose');
const crypto = require('crypto');

const logger = require('../logger/logger');

const trackSchema = new mongoose.Schema({
    trackCookie: {
        type: String,
        unique: true,
    },
    ip: {
        type: [String],
        required: true,
    },
}, {
    timestamps: true,
});

trackSchema.methods.generateTrackCookie = function () {
    if (this.trackCookie) {
        logger.warn('trackCookie already exists');
        return;
    }
    this.trackCookie = crypto.randomBytes(16).toString('hex');
    logger.debug(`Generated trackCookie: ${this.trackCookie}`);
}

const Track = mongoose.model('Track', trackSchema);

module.exports = Track;