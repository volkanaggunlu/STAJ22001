// src/models/product.js
const mongoose = require('mongoose');

const logger = require('../logger/logger');

const {
    MAX_PRODUCT_DESCRIPTION_LENGTH,
    MIN_PRODUCT_DESCRIPTION_LENGTH,
    MAX_PRODUCT_NAME_LENGTH,
    MIN_PRODUCT_NAME_LENGTH
} = require('../utils/constants.js')

const { slugify } = require('../utils/helpers.js');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        minlength: [MIN_PRODUCT_NAME_LENGTH, `Name must be at least ${MIN_PRODUCT_NAME_LENGTH} characters long`],
        maxlength: [MAX_PRODUCT_NAME_LENGTH, `Name must be at most ${MAX_PRODUCT_NAME_LENGTH} characters long`],
        trim: true,
    },
    description: {
        type: String,
        minlength: [MIN_PRODUCT_DESCRIPTION_LENGTH, `Description must be at least ${MIN_PRODUCT_DESCRIPTION_LENGTH} characters long`],
        maxlength: [MAX_PRODUCT_DESCRIPTION_LENGTH, `Description must be at most ${MAX_PRODUCT_DESCRIPTION_LENGTH} characters long`],
        trim: true
    },
    price: { // price can later be internationalized to include various currencies, then it will have to be an object with the price for each currency
        type: String,
        required: [true, 'Price is required'],
        trim: true,
    },
    discountedPrice: { // if there is a discountedPrice, the price will be shown as strikethrough and the discountedPrice will be shown as the actual price
        type: String,
        trim: true,
    },
    slug: {
        type: String,
        required: [true, 'Slug is required'],
        unique: true,
        trim: true,
        // defaults to the name of the product if not provided
        default: function () {
            return slugify(this.name);
        },
    },
    categories: [
        {
            category: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Category',
                required: true
            },
            rank: {
                type: Number,
                default: 0,
            },
        }
    ],
    vat: {
        type: Number,
        required: false,
    },
    // Array of objects. Each object will have a url and alt property, and a show boolean property
    images: {
        type: [
            {
                filename: { type: String, required: true },
                url: String,
                alt: String,
                rank: {
                    type: Number,
                    default: 0
                },
                isThumbnail: {
                    type: Boolean,
                    default: false
                },
                show: {
                    type: Boolean,
                    default: true
                },
            }
        ],
        required: [true, 'Images are required'],
    },
    stockMountId: {
        type: String,
        required: false,
    },
    stockMountVariantId: {
        type: String,
        required: false,
    },
    stock: { // if stock is -1, it means it is unlimited
        type: Number,
        required: [true, 'Stock is required'],
        default: -1,
    },
    fakeStock: { // the stock to display to arouse FOMO
        type: Number,
        required: false,
        default: Number.MAX_SAFE_INTEGER,
    },
    enabled: {
        type: Boolean,
        required: true,
        default: true,
    },
    type: {
        type: String,
        required: true,
        enum: ['simple', 'variant', 'bundle'],
        default: 'simple',
    },
    variants: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
            },
            choices: [
                {
                    name: {
                        type: String,
                        required: true,
                    },
                    value: {
                        type: String,
                        required: true,
                    }
                }
            ]
        }
    ],
    isSubVariant: {
        type: Boolean,
        default: false,
    },
    bundle: {
        products: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
            }
        ],
        amount: {
            type: Number,
        },
    },
}, {
    timestamps: true
});

// productSchema.virtual('variantChoices').get(function () {
//     return this.variants.map(variant => ({
//         name: variant.name,
//         values: this.variants.filter(v => v.name === variant.name).map(v => v.value)
//     }));
// });

productSchema.virtual('inStock').get(function () {
    return this.stock !== 0;
});

productSchema.virtual('isFixedBundle').get(function () {
    return this.isBundle && this.bundle.amount === this.bundle.products.length;
});

productSchema.pre(['find', 'findOne', 'findById'], async function (next) {
    this.populate('bundle.products');
    this.populate('variants.product');
    this.populate('categories.category');
    next();
});

productSchema.post('save', function (doc, next) {
    // set type to bundle if it has a bundle and to variant if it has variants
    logger.verbose('Product saved successfully (post): ' + JSON.stringify(doc));
    next();
});

productSchema.statics.findBySlug = async function (slug) {
    const product = await this.findOne({ slug });
    return product;
}

productSchema.statics.findNonSubVariants = async function (filter) {
    const products = await this.find({ ...filter, isSubVariant: false });
    return products;
}

productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
