const mongoose = require('mongoose');
const { slugify } = require('../utils/helpers.js');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Category name is required'],
        unique: true,
        trim: true,
        minlength: [2, 'Category name must be at least 2 characters long'],
        maxlength: [50, 'Category name must be at most 50 characters long']
    },
    slug: {
        type: String,
        required: [true, 'Slug is required'],
        unique: true,
        trim: true,
        default: function () {
            return slugify(this.name);
        },
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description must be at most 500 characters long']
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        default: null
    },
    level: {
        type: Number,
        default: 0
    },
    enabled: {
        type: Boolean,
        default: true
    },
    sortOrder: {
        type: Number,
        default: 0
    },
    seoTitle: {
        type: String,
        trim: true,
        maxlength: [100, 'SEO title must be at most 100 characters long']
    },
    seoDescription: {
        type: String,
        trim: true,
        maxlength: [200, 'SEO description must be at most 200 characters long']
    },
    image: {
        filename: String,
        url: String,
        alt: String
    }
}, {
    timestamps: true
});

// Virtual for subcategories
categorySchema.virtual('subcategories', {
    ref: 'Category',
    localField: '_id',
    foreignField: 'parent'
});

// Static method to find root categories
categorySchema.statics.findRootCategories = function() {
    return this.find({ parent: null, enabled: true }).sort({ sortOrder: 1, name: 1 });
};

// Static method to find by slug
categorySchema.statics.findBySlug = function(slug) {
    return this.findOne({ slug, enabled: true });
};

// Method to get full category path
categorySchema.methods.getPath = async function() {
    const path = [this];
    let current = this;
    
    while (current.parent) {
        current = await this.constructor.findById(current.parent);
        if (current) {
            path.unshift(current);
        }
    }
    
    return path;
};

// Pre-save middleware to set level based on parent
categorySchema.pre('save', async function(next) {
    if (this.parent) {
        const parentCategory = await this.constructor.findById(this.parent);
        if (parentCategory) {
            this.level = parentCategory.level + 1;
        }
    } else {
        this.level = 0;
    }
    next();
});

categorySchema.set('toJSON', { virtuals: true });
categorySchema.set('toObject', { virtuals: true });

const Category = mongoose.model('Category', categorySchema);

module.exports = Category; 