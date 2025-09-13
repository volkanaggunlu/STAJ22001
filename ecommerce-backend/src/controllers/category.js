const Category = require('../models/category');
const logger = require('../logger/logger');
const { ValidationError } = require('../errors/errors');
const isValidObjectId = require('../validation/isValidObjectId');

// Tüm kategorileri listele (hierarşik yapı ile)
const getAllCategories = async (req, res, next) => {
    logger.verbose('Entering getAllCategories');
    try {
        const { includeDisabled = false } = req.query;
        
        let filter = {};
        if (!includeDisabled) {
            filter.enabled = true;
        }

        const categories = await Category.find(filter)
            .populate('parent', 'name slug')
            .sort({ sortOrder: 1, name: 1 });

        logger.info(`Retrieved ${categories.length} categories`);
        res.send({ categories });
    } catch (error) {
        next(error);
    }
};

// Ana kategorileri listele (parent'ı null olanlar)
const getRootCategories = async (req, res, next) => {
    logger.verbose('Entering getRootCategories');
    try {
        const categories = await Category.findRootCategories()
            .populate({
                path: 'subcategories',
                match: { enabled: true },
                options: { sort: { sortOrder: 1, name: 1 } }
            });

        logger.info(`Retrieved ${categories.length} root categories`);
        res.send({ categories });
    } catch (error) {
        next(error);
    }
};

// Belirli bir kategorinin alt kategorilerini getir
const getSubcategories = async (req, res, next) => {
    logger.verbose('Entering getSubcategories');
    try {
        const { categoryId } = req.params;

        if (!isValidObjectId(categoryId)) {
            throw new ValidationError('Invalid category ID');
        }

        const subcategories = await Category.find({ 
            parent: categoryId, 
            enabled: true 
        }).sort({ sortOrder: 1, name: 1 });

        logger.info(`Retrieved ${subcategories.length} subcategories for category ${categoryId}`);
        res.send({ subcategories });
    } catch (error) {
        next(error);
    }
};

// ID ile kategori getir
const getCategoryById = async (req, res, next) => {
    logger.verbose('Entering getCategoryById');
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            throw new ValidationError('Invalid category ID');
        }

        const category = await Category.findById(id)
            .populate('parent', 'name slug');

        if (!category) {
            throw new ValidationError('Category not found');
        }

        logger.info(`Retrieved category: ${category.name}`);
        res.send(category);
    } catch (error) {
        next(error);
    }
};

// Slug ile kategori getir
const getCategoryBySlug = async (req, res, next) => {
    logger.verbose('Entering getCategoryBySlug');
    try {
        const { slug } = req.params;

        const category = await Category.findBySlug(slug)
            .populate('parent', 'name slug')
            .populate({
                path: 'subcategories',
                match: { enabled: true },
                options: { sort: { sortOrder: 1, name: 1 } }
            });

        if (!category) {
            throw new ValidationError('Category not found');
        }

        logger.info(`Retrieved category by slug: ${category.name}`);
        res.send(category);
    } catch (error) {
        next(error);
    }
};

// Yeni kategori oluştur (Admin)
const createCategory = async (req, res, next) => {
    logger.verbose('Entering createCategory');
    try {
        const { 
            name, 
            description, 
            parent, 
            enabled = true, 
            sortOrder = 0,
            seoTitle,
            seoDescription 
        } = req.body;

        if (!name) {
            throw new ValidationError('Category name is required');
        }

        // Parent kategori kontrolü
        if (parent && !isValidObjectId(parent)) {
            throw new ValidationError('Invalid parent category ID');
        }

        if (parent) {
            const parentCategory = await Category.findById(parent);
            if (!parentCategory) {
                throw new ValidationError('Parent category not found');
            }
        }

        const categoryData = {
            name: name.trim(),
            description: description?.trim(),
            parent: parent || null,
            enabled,
            sortOrder,
            seoTitle: seoTitle?.trim(),
            seoDescription: seoDescription?.trim()
        };

        const category = new Category(categoryData);
        await category.save();

        logger.info(`Category created successfully: ${category.name} (${category._id})`);
        res.status(201).send(category);
    } catch (error) {
        if (error.code === 11000) {
            // Duplicate key error
            if (error.keyPattern.name) {
                throw new ValidationError('Category name already exists');
            }
            if (error.keyPattern.slug) {
                throw new ValidationError('Category slug already exists');
            }
        }
        next(error);
    }
};

// Kategori güncelle (Admin)
const updateCategory = async (req, res, next) => {
    logger.verbose('Entering updateCategory');
    try {
        const { id } = req.params;
        const { 
            name, 
            description, 
            parent, 
            enabled, 
            sortOrder,
            seoTitle,
            seoDescription 
        } = req.body;

        if (!isValidObjectId(id)) {
            throw new ValidationError('Invalid category ID');
        }

        const category = await Category.findById(id);
        if (!category) {
            throw new ValidationError('Category not found');
        }

        // Parent kategori kontrolü
        if (parent && parent !== category.parent?.toString()) {
            if (!isValidObjectId(parent)) {
                throw new ValidationError('Invalid parent category ID');
            }

            // Kendi alt kategorisi olamaz
            if (parent === id) {
                throw new ValidationError('Category cannot be its own parent');
            }

            const parentCategory = await Category.findById(parent);
            if (!parentCategory) {
                throw new ValidationError('Parent category not found');
            }
        }

        // Güncelleme verileri
        const updateData = {};
        if (name !== undefined) updateData.name = name.trim();
        if (description !== undefined) updateData.description = description?.trim();
        if (parent !== undefined) updateData.parent = parent || null;
        if (enabled !== undefined) updateData.enabled = enabled;
        if (sortOrder !== undefined) updateData.sortOrder = sortOrder;
        if (seoTitle !== undefined) updateData.seoTitle = seoTitle?.trim();
        if (seoDescription !== undefined) updateData.seoDescription = seoDescription?.trim();

        const updatedCategory = await Category.findByIdAndUpdate(
            id, 
            updateData, 
            { new: true, runValidators: true }
        ).populate('parent', 'name slug');

        logger.info(`Category updated successfully: ${updatedCategory.name} (${updatedCategory._id})`);
        res.send(updatedCategory);
    } catch (error) {
        if (error.code === 11000) {
            // Duplicate key error
            if (error.keyPattern.name) {
                throw new ValidationError('Category name already exists');
            }
            if (error.keyPattern.slug) {
                throw new ValidationError('Category slug already exists');
            }
        }
        next(error);
    }
};

// Kategori sil (Admin)
const deleteCategory = async (req, res, next) => {
    logger.verbose('Entering deleteCategory');
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            throw new ValidationError('Invalid category ID');
        }

        const category = await Category.findById(id);
        if (!category) {
            throw new ValidationError('Category not found');
        }

        // Alt kategorilerin kontrolü
        const subcategories = await Category.find({ parent: id });
        if (subcategories.length > 0) {
            throw new ValidationError('Cannot delete category that has subcategories. Please delete or move subcategories first.');
        }

        // TODO: Ürün kontrolü - bu kategoriye ait ürün var mı?
        // const Product = require('../models/product');
        // const productsWithCategory = await Product.find({ 'categories.category': id });
        // if (productsWithCategory.length > 0) {
        //     throw new ValidationError('Cannot delete category that has products. Please move products to another category first.');
        // }

        await Category.findByIdAndDelete(id);

        logger.info(`Category deleted successfully: ${category.name} (${category._id})`);
        res.send({ message: 'Category deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// Kategori sıralama güncelle (Admin)
const updateCategoryOrder = async (req, res, next) => {
    logger.verbose('Entering updateCategoryOrder');
    try {
        const { categories } = req.body; // [{ id, sortOrder }, ...]

        if (!Array.isArray(categories) || categories.length === 0) {
            throw new ValidationError('Categories array is required');
        }

        const bulkOps = categories.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { sortOrder: item.sortOrder }
            }
        }));

        await Category.bulkWrite(bulkOps);

        logger.info(`Updated sort order for ${categories.length} categories`);
        res.send({ message: 'Category order updated successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllCategories,
    getRootCategories,
    getSubcategories,
    getCategoryById,
    getCategoryBySlug,
    createCategory,
    updateCategory,
    deleteCategory,
    updateCategoryOrder
}; 