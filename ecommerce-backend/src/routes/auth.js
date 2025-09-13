// src/routes/auth.js
const express = require('express');
const { register, login, getUser } = require('../controllers/auth');
const auth = require('../middleware/auth');
const { validateRegistration, validateLogin } = require('../middleware/validate');

const logger = require('../logger/logger');
const router = express.Router();

router.post('/register', validateRegistration, auth, register);
router.post('/login', validateLogin, auth, login);
router.get('/me', auth, getUser);

logger.info('Auth routes enabled');

module.exports = router;
