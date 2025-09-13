const Cart = require('../models/cart');
const Product = require('../models/product');

const { ValidationError } = require('../errors/errors.js');

const logger = require('../logger/logger');

const getOrCreateCart = async (req, res, next) => {
    logger.verbose('Entering getOrCreateCart');

    try {
        const { session_id, user, trackCookie } = req;

        // logger.debug('req.session_id:', session_id);
        // logger.debug('req.user:', user);

        let cart;

        if (!session_id) {
            logger.verbose('no session_id. creating new cart')
            cart = new Cart({ products: [], user: user?._id ? user._id.toString() : null, trackCookie: trackCookie ?? null });
            cart.save();
            logger.verbose('new cart id:' + cart._id + ' exiting getOrCreateCart')
            return res.json(cart)
        }

        cart = await Cart.findOne({ _id: session_id, bought: false });

        // let boughtCart;
        if (!cart) {
            logger.verbose(`No unbought cart found with the session_id ${session_id}. Creating a new one`);

            cart = new Cart({ products: [], user: user?._id ? user._id.toString() : null, trackCookie: trackCookie ?? null });
            await cart.save();

            // boughtCart = Cart.findById({_id: session_id})
            // if (boughtCart) {
            //     logger.warn("Someone paid for the cart but didn't land on the odeme-basarili pages to refresh their cart. " + boughtCart._id)
            //     logger.debug('new cart: ' + cart._id)
            //     res.cookie('session_id', cart._id)
            // }

            logger.verbose(`Created new cart ${cart._id}`);
        }

        logger.info(`Returning cart ${cart._id}`);
        res.json(cart);
    } catch (error) {
        next(error);
    }
};

const addToCart = async (req, res, next) => {
    logger.verbose('Entering addToCart');
    try {
        const { session_id, user, trackCookie } = req;

        let cart = await Cart.findById(session_id)
        if (!cart) {
            cart = new Cart({ products: [], user: user?._id ? user._id.toString() : null, trackCookie: trackCookie ?? null });
        }
        const { productId, quantity, bundledProducts } = req.body;
        const product = await Product.findById(productId);
        if (!product) {
            throw new ValidationError('Product with id ' + productId + ' not found');
        }
        if (quantity <= 0) {
            throw new ValidationError('Quantity must be a positive integer. Quantity: ' + quantity);
        }

        logger.verbose(`Adding product with ID ${productId} to cart ${cart._id} with quantity ${quantity}`);
        const existingProduct = cart.products.find(p => p.product._id == productId && (!p.bundledProducts || p.bundledProducts.length == 0 || p.bundledProducts.every((value, index) => value._id == bundledProducts[index] || p.bundledProducts.every((value, index) => value._id == bundledProducts[index]._id))));

        if (existingProduct) {
            if (!existingProduct.bundledProducts || existingProduct.bundledProducts.length === 0 ||
                (existingProduct.bundledProducts &&
                    existingProduct.bundledProducts.length === bundledProducts.length &&
                    existingProduct.bundledProducts.every((value, index) => value._id == bundledProducts[index]))) {
                logger.debug('increasing existingProduct:', existingProduct.bundledProducts.map(p => p._id));
                logger.debug('increasing bundledProducts:', bundledProducts);
                existingProduct.quantity += quantity;
            } else {
                cart.products.push({ product: productId, quantity, bundledProducts });
            }
        } else {
            cart.products.push({ product: productId, quantity, bundledProducts });
        }
        await cart.save();
        res.json(cart);
        logger.info(`Added product with ID ${productId} to cart ${cart._id} with quantity ${quantity}`);
        return;
    } catch (error) {
        next(error);
    }
}

const removeFromCart = async (req, res, next) => {
    logger.verbose('Entering removeFromCart');
    try {
        let cart = await Cart.findById(req.session_id)

        let { product } = req.params;

        let bundledProducts
        product = JSON.parse(product);
        const productId = product._id;

        // HANDLE THE BUNDLED PRODUCTS!!!!!
        if (product.bundledProducts && product.bundledProducts.length > 1) {
            bundledProducts = product.bundledProducts;
        }

        // Does the product exist in the cart? If there is, also check if it is a bundle and the bundle items are the same. Log a warning if not.
        let productToRemove;
        let newProducts;
        cart.products.forEach((cartProduct, i) => {
            if (cartProduct.product._id == productId) {
                if (!bundledProducts || bundledProducts.length <= 1) {
                    // it is not a bundled product. 
                    newProducts = cart.products.filter(p => p.product._id != productId);
                    productToRemove = cartProduct;
                } else {
                    // it is a bundled product
                    if (bundledProducts.every((bundledProduct, index) => {
                        return bundledProduct == cartProduct.bundledProducts[index]._id
                    })) {
                        // this is the right bundled product
                        newProducts = [...cart.products.slice(0, i), ...cart.products.slice(i + 1)]
                        productToRemove = cartProduct;
                    } else {
                        // this is the wrong bundled product
                    }
                }
            }
        })

        if (newProducts.length === 1 && newProducts[0].product.categories.some(category => category.category == 'crosssell')) {
            // if the only product left in the cart is a crosssell product, convert it to a normal product
            // the crosssell products have slug with a prefix of 'crosssell-' and only simple and variant products can be crosssell products
            // simply find the slug without the prefix and find the product in the database
            const productSlug = newProducts[0].product.slug.replace('crosssell-', ''); 
            const product = await Product.findOne({ slug: productSlug });
            if (product) {
                newProducts[0].product = product;
            } else {
                logger.warn(`Crosssell product with slug ${crosssellProduct} not found in database`);
            }
        }

        if (!productToRemove) {
            throw new ValidationError(`Product with ID ${productId} ${bundledProducts ? "and bundledProducts: " + bundledProducts : ""} not found in cart`);
        }

        cart.products = newProducts;
        await cart.save();
        logger.info(`Removed product with ID ${productId} ${bundledProducts ? "and bundledProducts: " + bundledProducts : ""} from cart ${cart._id}`);
        res.json(cart);
    } catch (error) {
        next(error)
    }
}

const updateQuantity = async (req, res, next) => {
    logger.verbose('Entering updateQuantity');
    try {
        const cart = await Cart.findById(req.session_id)

        let { product } = req.params;
        const { quantity } = req.body;

        if (!Number.isInteger(quantity) || quantity <= 0) {
            throw new ValidationError(`Invalid quantity: ${quantity}`);
        }

        let bundledProducts
        product = JSON.parse(product);
        const productId = product._id;

        // HANDLE THE BUNDLED PRODUCTS!!!!!
        if (product.bundledProducts && product.bundledProducts.length > 1) {
            bundledProducts = product.bundledProducts;
        }

        // Does the product exist in the cart? If there is, also check if it is a bundle and the bundle items are the same. Log a warning if not.
        let productToUpdate;
        let newProducts;
        cart.products.forEach((cartProduct, i) => {
            if (cartProduct.product._id == productId) {
                if (!bundledProducts || bundledProducts.length <= 1) {
                    // it is not a bundled product. 
                    productToUpdate = cart.products.find(p => p.product._id == productId);
                    productToUpdate.quantity = quantity;
                } else {
                    // it is a bundled product
                    if (bundledProducts.every((bundledProduct, index) => {
                        return bundledProduct == cartProduct.bundledProducts[index]._id
                    })) {
                        // this is the right bundled product
                        newProducts = [...cart.products.slice(0, i), { ...cartProduct, quantity: quantity }, ...cart.products.slice(i + 1)]
                        productToUpdate = cartProduct;
                    } else {
                        // this is the wrong bundled product
                    }
                }
            }
        })

        if (!productToUpdate) {
            throw new ValidationError(`Product with ID ${productId} ${bundledProducts ? "and bundledProducts: " + bundledProducts : ""} not found in cart`);
        }

        if (newProducts) {
            cart.products = newProducts;
        }
        await cart.save();

        logger.info(`Updated the quantity of ${productId} to ${quantity} in cart ${cart._id}`);
        res.json(cart);
    } catch (error) {
        next(error)
    }
}

const clearCart = async (req, res, next) => {
    logger.verbose('Entering clearCart');
    try {
        const cart = await Cart.findById(req.session_id)

        if (!cart) {
            throw new ValidationError(`Cart not found`);
        }

        cart.products = [];
        await cart.save();
        logger.info(`Cleared cart ${cart._id}`);
        res.json(cart);
    } catch (error) {
        next(error)
    }
}

const getCartById = async (req, res, next) => {
    logger.verbose('Entering getCartById');
    try {
        const cart = await Cart.findById(req.params.id)

        
        if (cart) {
            logger.verbose(`Got cart by id ${cart._id}`);
        } else {
            logger.verbose(`No cart found with ${req.params.id}`)
        }
        res.json(cart);
    } catch (error) {
        next(error)
    }
}

module.exports = {
    getOrCreateCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartById,
};
