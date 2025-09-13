const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    discount: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: function (value) {
                if (this.discountType === 'percentage' && (value > 100 || value < 0)) {
                    return false;
                } else if (this.discountType === 'fixed' && value < 0) {
                    return false;
                }
                return true;
            },
            message: props => `${props.value} is not a valid discount value!`
        }
    },
    discountType: {
        type: String,
        required: true,
        enum: ['percentage', 'fixed']
    },
    expirationDate: {
        type: Date,
        required: false,
        default: null,
        validate: {
            validator: function (value) {
                if (value === null) {
                    return true;
                }
                return value > Date.now();
            },
            message: props => `Expiration date must be in the future!`
        }
    },
    category: {
        type: {
            inclusive: {
                type: Boolean,
                default: true
            },
            categories: [String]
        },
        required: false,
        default: null
    },
    enabled: {
        type: Boolean,
        default: true
    },
    usageCount: {
        type: Number,
        default: 0
    },
    maxUsage: {
        type: Number,
        required: true,
        default: 9999,
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Indexing frequently queried fields
couponSchema.index({ expirationDate: 1 });
couponSchema.index({ enabled: 1 });
couponSchema.index({ usage: 1 });
couponSchema.index({ maxUsage: 1 });
couponSchema.index({ isActive: 1 });

couponSchema.virtual('isActive').get(function () {
    return (this.expirationDate > Date.now() || this.expirationDate === null) && this.usageCount < this.maxUsage && this.enabled;
});

// If maxUsage is 9999, the coupon can be used an unlimited number of times
couponSchema.methods.isExpired = function () {
    return ((this.expirationDate !== null && this.expirationDate < Date.now()) ||
        ((this.usageCount >= this.maxUsage) && !(this.maxUsage === 9999)) ||
        !this.enabled);
};

const Coupon = mongoose.model('Coupon', couponSchema);

module.exports = Coupon;