// src/routes/products.js
const express = require('express');
const multer = require('multer');

const logger = require('../logger/logger');

const authAdmin = require('../middleware/authAdmin.js');
const { createProduct, getAllProducts, getProductById, getProductBySlug, deleteProductById, deleteProductBySlug, getProductsByCategory, updateProduct, getAllNonSubVariantProducts, getNonSubVariantProductsByCategory } = require('../controllers/product.js');

const { validateProduct } = require('../middleware/validate.js');

const upload = require('../services/imageUploader.js');
const { addImage, updateImage } = require('../controllers/images.js');

const router = express.Router();


// Route to create a new product
router.post('/', authAdmin, (req, res, next) => {
    logger.verbose('CREATING PRODUCT: Parsing formData fields and uploading images');
    next();
}, upload.array('images'), (req, res, next) => {
    logger.debug(`req.body: ${JSON.stringify(req.body)}`);
    logger.debug(`req.params: ${JSON.stringify(req.params)}`);
    logger.verbose('CREATING PRODUCT: Now validating the product');
    next();
}, validateProduct, (req, res, next) => {
    logger.verbose('CREATING PRODUCT: Validation successful. Now updating the database');
    next();
}, createProduct);

// Route to get all products
router.get('/', getAllProducts);

// Route to get products of a specific category
router.get('/category/:category', getProductsByCategory);

// Route to get a single product by ID
router.get('/id/:_id', getProductById);

// Route to get a single product by slug
router.get('/slug/:slug', getProductBySlug);

// Route to update a product by ID
// router.put('/id/:id', authAdmin, validateProduct, updateProduct);

// Route to delete a product by ID
router.delete('/id/:_id', authAdmin, deleteProductById);

// Route to delete a product by slug
router.delete('/slug/:slug', authAdmin, deleteProductBySlug);

// Route to add an image to a product
router.post('/images/:slug', authAdmin, upload.single('image'), (req, res, next) => {
    if (!req.file) {
        logger.error('No image file uploaded');
        return res.status(400).send('No image file uploaded');
    } else {
        logger.info('Image file has been added to the filesystem. Now adding image URL to product in database');
    }
    next();
}, addImage);

router.post('/images', authAdmin, updateImage);

router.post('/update', authAdmin, updateProduct);

router.get('/nonSubVariant/', getAllNonSubVariantProducts);

router.get('/nonSubVariant/category/:category', getNonSubVariantProductsByCategory);

logger.info('Product and images routes enabled');

module.exports = router;