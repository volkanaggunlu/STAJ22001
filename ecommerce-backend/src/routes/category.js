const express = require('express');
const authAdmin = require('../middleware/authAdmin.js');
const { validateCategory } = require('../middleware/validate.js');
const {
    getAllCategories,
    getRootCategories,
    getSubcategories,
    getCategoryById,
    getCategoryBySlug,
    createCategory,
    updateCategory,
    deleteCategory,
    updateCategoryOrder
} = require('../controllers/category.js');

const logger = require('../logger/logger');

const router = express.Router();

// Public Routes - Herkes erişebilir

// Tüm kategorileri listele
router.get('/', getAllCategories);

// Ana kategorileri listele (parent'ı null olanlar)
router.get('/root', getRootCategories);

// Belirli bir kategorinin alt kategorilerini getir
router.get('/:categoryId/subcategories', getSubcategories);

// ID ile kategori getir
router.get('/id/:id', getCategoryById);

// Slug ile kategori getir
router.get('/slug/:slug', getCategoryBySlug);

// Admin Routes - Sadece admin erişebilir

// Yeni kategori oluştur
router.post('/', authAdmin, createCategory);

// Kategori güncelle
router.put('/:id', authAdmin, updateCategory);

// Kategori sil
router.delete('/:id', authAdmin, deleteCategory);

// Kategori sıralama güncelle
router.post('/reorder', authAdmin, updateCategoryOrder);

module.exports = router; 