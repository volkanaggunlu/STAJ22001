//Implement JWT-based authentication in the auth.js middleware.

// src/middleware/auth.js
const jwt = require('jsonwebtoken');

const User = require('../models/user');
const { AuthenticationError, ValidationError } = require('../errors/errors.js');
const logger = require('../logger/logger');
const isValidObjectId = require('../validation/isValidObjectId.js');

const { JWT_SECRET } = require('../config/environment.js');

const auth = async (req, res, next) => {
  logger.verbose('Entered authentication middleware');
  try {
    const isAnonymous = req.header('Authorization') ? 'false' : 'true';
    const token = req.header('Authorization')?.replace('Bearer ', '');

    req.isAnonymous = isAnonymous;
    req.token = token;
    const session_id = req.session_id

    if (session_id && !isValidObjectId(session_id)) {
      throw new ValidationError('Invalid session_id: ' + session_id);
    }

    // if (!req.token && !session_id) {
    //   logger.verbose('No token provided in auth, creating an anonymous session');
    //   const cart = await new Cart({ products: [], trackCookie: trackCookie ?? null });
    //   req.session_id = cart._id;
    //   cart.save();
    //   next();
    // } else 
    // if (!req.token && session_id) {
    //   logger.verbose('No token provided in auth, using session_id');
    //   next();
    // } else 
    
    if (req.token) {
      logger.verbose('Token provided in auth');
      let decoded;
      decoded = jwt.verify(req.token, JWT_SECRET);
      if (!decoded) {
        throw new AuthenticationError('Invalid token');
      }
      const user = await User.findOne({ _id: decoded._id });
      if (!user) {
        throw new AuthenticationError('User not found');
      }
      req.user = user.toJSON();
      logger.info('User authenticated '+ user._id);
      return next();
    }
    logger.verbose('Left authentication middleware without a user')
    return next();
  } catch (error) {
    next(error);
  }
};

module.exports = auth;