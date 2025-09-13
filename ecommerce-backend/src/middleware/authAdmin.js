// src/middleware/authAdmin.js
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { AuthenticationError } = require('../errors/errors.js');

const logger = require('../logger/logger');

const JWT_SECRET = require('../config/environment.js').JWT_SECRET;

const authAdmin = async (req, res, next) => {
  logger.verbose('Entering authenticating admin middleware');
  try {
    const token = req.header('Authorization')?.replace('Bearer ', ''); // gets the pure token from the header
    logger.verbose('Authenticating admin ' + token);
    if (!token) {
      throw new AuthenticationError('No token provided');
    }

    logger.verbose('decoding token');
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      throw new AuthenticationError('Token is not valid');
    }

    logger.verbose('finding user');
    const user = await User.findOne({ _id: decoded._id, 'tokens.token': token });

    if (!user) {
      logger.warn('User not found');
      throw new AuthenticationError('User not found');
    }

    if (user.role !== 'admin') {
      logger.warn('User is not an admin');
      throw new AuthenticationError('User is not an admin');
    }

    req.token = token;
    req.user = user;
    logger.info('Admin authenticated');
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authAdmin;