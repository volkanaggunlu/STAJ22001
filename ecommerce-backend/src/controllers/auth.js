// TODO: add logging, error handling, and validation to the routes also add a route to delete a user
const User = require('../models/user.js');
const Cart = require('../models/cart.js');
const { ValidationError, AuthenticationError } = require('../errors/errors.js');

const logger = require('../logger/logger');

const register = async (req, res, next) => {
  logger.verbose('Entering register');
  try {
    const { email, password, name, surname, phone } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ValidationError('Bu email adresi zaten kullanımda.'); // Türkçe çünkü bu hata kullanıcıya gösterilebilir
    }
    const user = new User({ email, password, name, surname, phone });
    await user.save();
    const token = await user.generateAuthToken();
    req.user = user.toJSON();
    // if there is a session token, link it to the user
    if (req.session_id) {
      logger.verbose(`Linking cart ${req.session_id} to user ${user._id}`);
      const cart = await Cart.findById(req.session_id)
      cart.user = user._id;
      await cart.save();
      logger.verbose(`Linked cart ${cart._id} to user ${user._id}`);
    }
    logger.info(`User ${user._id} registered successfully`);
    res.status(201).send({ user: user.toJSON(), token });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  logger.verbose('Entering login');
  try {
    const { email, password } = req.body;
    const user = await User.findByCredentials(email, password);

    if (!user) {
      throw new AuthenticationError('Email veya şifre hatalı');
    }

    const token = await user.generateAuthToken();
    req.user = user.toJSON();

    if (req.session_id) {
      logger.verbose(`Linking cart ${req.session_id} to user ${user._id}`);
      const cart = await Cart.findById(req.session_id)
      cart.user = user._id;
      await cart.save();
      logger.verbose(`Linked cart ${cart._id} to user ${user._id}`);
    }

    logger.info(`User ${user._id} logged in successfully`);
    return res.send({ user: user.toJSON(), token });
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  logger.verbose('Entering getUser');
  try {
    if (!req.user) {
      throw new AuthenticationError('Kullanıcı girişi yapmalısınız'); // Türkçe çünkü bu hata kullanıcıya gösterilebilir
    } else {
      logger.info(`Returning user ${req.user._id}`);
    }
    return res.send( req.user );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
  getUser
};