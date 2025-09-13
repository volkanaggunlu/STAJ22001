const express = require('express');
const auth = require('../middleware/auth.js');
const { getUserById, } = require('../controllers/user.js');

const logger = require('../logger/logger');

const router = express.Router();


// Route to get a user by id
router.get('/id/:id', auth, getUserById);

logger.info('User routes enabled');

module.exports = router;