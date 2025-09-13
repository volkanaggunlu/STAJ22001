const mongoose = require('mongoose');

const emailSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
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

const Email = mongoose.model('Email', emailSchema);

module.exports = Email;