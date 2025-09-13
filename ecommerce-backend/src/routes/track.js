// src/routes/auth.js
const express = require('express');

const { createTrack, validateTrack } = require('../controllers/track');

const logger = require('../logger/logger');

const router = express.Router();


// creating track is done in the middleware if track is missing

router.get('/', createTrack);

router.get('/valid', validateTrack);

logger.info('Track routes enabled');

module.exports = router;
