// src/app.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const cookieHandler = require('cookie');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product.js');
const cartRoutes = require('./routes/cart.js');
const userRoutes = require('./routes/user.js');
const orderRoutes = require('./routes/order.js');
const couponRoutes = require('./routes/coupon.js');
const emailRoutes = require('./routes/email.js');
const trackRoutes = require('./routes/track.js');
const discountTimerRoutes = require('./routes/discountTimer.js');
const reviewRoutes = require('./routes/review.js');
const categoryRoutes = require('./routes/category.js');

const errorHandler = require('./middleware/errorHandler');

const requestLogger = require('./logger/requestLogger');
const logger = require('./logger/logger');

const { MONGO_URI, PORT, NODE_ENV, TEST_MODE, MERCHANT_ID } = require('./config/environment.js');

const app = express();

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => logger.info('Connected to MongoDB'))
  .catch(err => logger.error('MongoDB connection error:', err));

// Scheduler
require('./modules/fake_stock/stockResetScheduler');
require('./modules/discount/discountResetScheduler');

// Middleware
app.use(cors());
logger.info('CORS enabled');
app.use(helmet());
logger.info('Helmet enabled');

// Request logging
app.use(requestLogger);

app.use(express.json());
logger.info('Express JSON enabled');
app.use(express.urlencoded({ extended: true }));
logger.info('Express URL encoded enabled');

// Rate limiting
// if (NODE_ENV === 'production') {
//   const limiter = rateLimit({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     max: 1500 // limit each IP to 1500 requests per windowMs
//   }); 
//   app.use('/api', limiter);
//   logger.info('Rate limiting enabled');
// }

// Handle cookies
app.use((req, res, next) => {
  const cookieHeader = req.header('Cookie');
  let cookies
  if (cookieHeader) {
    cookies = cookieHandler.parse(cookieHeader);

    Object.keys(cookies).forEach((key) => {
      req[key] = cookies[key];
    });
  }

  next();
});

// Serve static files
app.use('/api/product-images', express.static(path.join(process.cwd(), 'public/product-images')));
logger.info(`serve static files from ${path.join(process.cwd(), 'public/product-images')}`);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/user', userRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/coupon', couponRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/track', trackRoutes);
app.use('/api/discountTimer', discountTimerRoutes);
app.use('/api/review', reviewRoutes);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res, next) => {
  logger.error(`404 - Not Found - ${req.originalUrl} - ${req.method} - ${req.ip}`);
  res.status(404).json({
    status: 'error',
    message: 'Not Found'
  });
});

app.listen(PORT, () => logger.info(`Server running on port ${PORT} on ${NODE_ENV} mode with TEST_MODE=${TEST_MODE}${NODE_ENV === "development" ? ` and MERCHANT_ID=${MERCHANT_ID}` : null}`));

module.exports = app;

