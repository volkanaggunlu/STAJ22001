//Use a library like Joi or express-validator in the validate.js middleware.
// src/middleware/validate.js
const { body, validationResult } = require('express-validator');
const { ValidationError } = require('../errors/errors.js');

const logger = require('../logger/logger');

const {
  MAX_PRODUCT_DESCRIPTION_LENGTH,
  MIN_PRODUCT_DESCRIPTION_LENGTH,
  MAX_PRODUCT_NAME_LENGTH,
  MIN_PRODUCT_NAME_LENGTH
} = require('../utils/constants.js');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.warn(`Validation errors: ${JSON.stringify(errors.array())}`);
    const errorMessages = errors.array().map(error => error.msg);
    throw new ValidationError(errorMessages.join(', '));
  }
  next();
};

exports.validateRegistration = [
  body('email').isEmail().withMessage('Enter a valid email address'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  body('name').isLength({ min: 2 }).withMessage('Name is required and must be at least 2 characters long'),
  body('surname').isLength({ min: 2 }).withMessage('Surname is required and must be at least 2 characters long'),
  body('phone').isMobilePhone('any').isLength({min: 10, max: 14}).withMessage('Enter a valid phone number'), // Returns as error message "Invalid value" if it starts with +90 but is not a valid number 
  handleValidationErrors
];

exports.validateLogin = [
  body('email').isEmail().withMessage('Enter a valid email address'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

exports.validateProduct = [
  body('name').isLength({ min: MIN_PRODUCT_NAME_LENGTH, max: MAX_PRODUCT_NAME_LENGTH }).withMessage(`Name must be between ${MIN_PRODUCT_NAME_LENGTH} and ${MAX_PRODUCT_NAME_LENGTH} characters long`),
  body('description').optional().isLength({ min: MIN_PRODUCT_DESCRIPTION_LENGTH, max: MAX_PRODUCT_DESCRIPTION_LENGTH }).withMessage(`Description must be between ${MIN_PRODUCT_DESCRIPTION_LENGTH} and ${MAX_PRODUCT_DESCRIPTION_LENGTH} characters long`),
  body('slug').optional({ checkFalsy: true }).isSlug().withMessage('Slug must be a valid slug or an empty string'),
  body('price').isNumeric().withMessage('Price must exist and be a number'),
  body('stock').optional().isInt({ min: -1 }).withMessage('Stock must exist and be a non-negative integer or -1 for infinite stock'),
  handleValidationErrors
];

exports.validateCategory = [
  body('name').isLength({ min: 2, max: 50 }).withMessage('Category name must be between 2 and 50 characters long'),
  body('description').optional().isLength({ max: 500 }).withMessage('Description must be at most 500 characters long'),
  body('parent').optional().isMongoId().withMessage('Parent must be a valid MongoDB ObjectId'),
  body('enabled').optional().isBoolean().withMessage('Enabled must be a boolean value'),
  body('sortOrder').optional().isInt({ min: 0 }).withMessage('Sort order must be a non-negative integer'),
  body('seoTitle').optional().isLength({ max: 100 }).withMessage('SEO title must be at most 100 characters long'),
  body('seoDescription').optional().isLength({ max: 200 }).withMessage('SEO description must be at most 200 characters long'),
  handleValidationErrors
];