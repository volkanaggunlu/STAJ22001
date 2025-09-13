// Consider using Swagger or a similar tool to document your API endpoints.

// src/controllers/product.js
const Product = require('../models/product.js');

const { ValidationError } = require('../errors/errors.js');
const isValidObjectId = require('../validation/isValidObjectId.js');

const logger = require('../logger/logger');
const { slugify } = require('../utils/helpers.js');
const { KDV } = require('../config/environment.js');

const createProduct = async (req, res, next) => {
  logger.verbose('Entering createProduct');
  try {
    const { name, description, price, discountedPrice, categories, vat, stock, enabled, type, variants, bundle, isSubVariant } = req.body;
    const images = req.files.map(file => ({ filename: file.filename, alt: file.originalname, url: file.destination }));
    logger.silly(`req.body: ${JSON.stringify(req.body)}`);
    logger.silly(`req.params: ${JSON.stringify(req.params)}`);
    logger.silly(`req.files: ${JSON.stringify(req.files)}`);
    logger.debug(`images: ${JSON.stringify(images)}`);
    const slug = req.body.slug || slugify(name);
    const existingProduct = await Product.findOne({ slug });
    if (existingProduct) {
      throw new ValidationError('Product with this slug already exists: ' + slug);
    }

    const product = new Product({
      name,
      description,
      discountedPrice,
      slug,
      price,
      categories: categories ? JSON.parse(categories).map(category => ({ ...category, category: slugify(category.category) })) : [],
      vat: vat ? vat : null,
      images,
      stock,
      enabled: enabled ?? undefined,
      type: type ?? undefined,
      variants: variants ? JSON.parse(variants) : null,
      bundle: bundle ? JSON.parse(bundle) : null,
      isSubVariant: isSubVariant ?? false,
    });
    await product.save();
    logger.info(`Product with name ${name} created successfully. product: ${JSON.stringify(product)}`);
    res.status(201).send({ product: product.toJSON() });
  } catch (error) {
    next(error);
  }
};

const getAllProducts = async (req, res, next) => {
  logger.verbose('Entering getAllProducts');
  try {
    const products = await Product.find({ enabled: true });
    logger.verbose('Got all products');
    res.send({ products });
  } catch (error) {
    next(error);
  }
};

const getProductsByCategory = async (req, res, next) => {
  logger.verbose('Entering getProductsByCategory');
  try {
    const { category } = req.params;
    const products = await Product.find({
      "categories.category": slugify(category),
      enabled: true
    });
    logger.verbose(`Got all products with category: ${category}`);
    res.send({ products });
  } catch (error) {
    next(error);
  }
}

const getAllNonSubVariantProducts = async (req, res, next) => {
  logger.verbose('Entering getAllNonSubVariantProducts');
  try {
    const products = await Product.findNonSubVariants({ enabled: true });
    logger.verbose('Got all non sub variant products');
    res.send({ products });
  } catch (error) {
    next(error);
  }
}

const getNonSubVariantProductsByCategory = async (req, res, next) => {
  logger.verbose('Entering getNonSubVariantProductsByCategory');
  try {
    const { category } = req.params;
    const products = await Product.findNonSubVariants({
      "categories.category": slugify(category),
      enabled: true
    });
    logger.verbose(`Got all non sub variant products with category: ${category}`);
    res.send({ products });
  } catch (error) {
    next(error);
  }
}


const getProductById = async (req, res, next) => {
  logger.verbose('Enterging getProductById');
  try {
    const { _id } = req.params;
    logger.info('Getting the product with the _id: ' + _id);

    if (!isValidObjectId(_id)) {
      throw new ValidationError('Invalid _id in getProductById: ' + _id);
    }

    const product = await Product
      .findById(_id)
    if (!product) {
      throw new ValidationError('Product not found');
    }
    res.send({ product });
  }
  catch (error) {
    next(error);
  }
}

const getProductBySlug = async (req, res, next) => {
  logger.verbose('Entering getProductBySlug');
  try {
    const { slug } = req.params;
    // TODO: validate slug is slug
    const product = await Product
      .findBySlug(slug)

    // if (product.variants.products) {
    //   await product.populate('variants.products')
    // } else if (product.bundle.products) {
    //   await product.populate('bundle.products')
    // }

    if (!product) {
      throw new ValidationError('Product not found');
    }
    logger.info(`Successfully found the product with the slug: ${slug}`);
    res.send({ product });
  }
  catch (error) {
    next(error);
  }
}

const deleteProductById = async (req, res, next) => {
  logger.verbose('Entering deleteProductById');
  try {
    const { _id } = req.params;

    if (!isValidObjectId(_id)) {
      throw new ValidationError('Invalid _id in deleteProductById: ' + _id);
    }

    const product = await Product.findByIdAndDelete(_id);
    if (!product) {
      throw new ValidationError('Product not found');
    }
    logger.info(`Successfully deleted the product with the _id: ${_id}`);
    res.send({ product });
  }
  catch (error) {
    next(error);
  }
}

const deleteProductBySlug = async (req, res, next) => {
  logger.verbose('Entering deleteProductBySlug');
  try {
    const { slug } = req.params;

    const product = await Product.findOne({ slug })
    if (!product) {
      throw new ValidationError('Product not found');
    }
    await product.deleteOne();
    logger.info(`Successfully deleted the product with the slug: ${slug}`);
    res.send({ product });
  }
  catch (error) {
    next(error);
  }
}

const updateProduct = async (req, res, next) => {
  logger.verbose('Entering updateProduct');

  try {
    const { description, slug, price, discountedPrice } = req.body;
    const product = await Product.findOne({ slug });
    if (!product) {
      throw new ValidationError('Product not found');
    }
    if (description) product.description = description;
    if (price) product.price = price;
    if (discountedPrice) product.discountedPrice = discountedPrice;

    await product.save();
    logger.info(`Successfully updated the product with the slug: ${slug}`);
    res.send( product );
  }
  catch (error) {
    next(error);
  }
}


module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  getProductBySlug,
  deleteProductById,
  deleteProductBySlug,
  getProductsByCategory,
  updateProduct,
  getAllNonSubVariantProducts,
  getNonSubVariantProductsByCategory,
};
