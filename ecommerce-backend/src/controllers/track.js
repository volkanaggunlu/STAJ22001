const Track = require('../models/track.js');

const { ValidationError } = require('../errors/errors.js');

const logger = require('../logger/logger');

const createTrack = async (req, res, next) => {
    logger.verbose('Entering createTrack');
    try {
        const ip = req.headers['x-forwarded-for'] || req.connection?.remoteAddress;
        logger.debug(`Request IP: ${ip}`);
        const existingTrack = await Track.findOne({ trackCookie: req.trackCookie });
        if (existingTrack) {
            logger.debug(`Track already exists for trackCookie ${req.trackCookie}`);
            if (!existingTrack.ip.includes(ip)) {
                existingTrack.ip.push(ip);
                await existingTrack.save();
                logger.info(`Added IP ${ip} to track with trackCookie ${req.trackCookie}`);
                res.status(200).send({ message: 'Track already exists, added the new IP' });
            } else {
                logger.info(`IP ${ip} already exists in track with trackCookie ${req.trackCookie}`);
                res.status(200).send({ message: 'Track already exists' });
                throw new ValidationError('This IP already exists in track');
            }
        } else {
            const track = new Track({ ip: [ip] });
            track.generateTrackCookie();
            await track.save();
            logger.info(`Created track with trackCookie ${track.trackCookie} for new visitor`);
            res.status(201).send({ value: track.trackCookie, message: 'Track created', new: 1 });
        }
    } catch (error) {
        next(error);
    }
};

const validateTrack = async (req, res, next) => {
    logger.verbose('Entering validateTrack');
    try {
        let track;
        if (req.trackCookie) {
            track = await Track.findOne({ trackCookie: req.trackCookie });
        }
        if (!track) {
            logger.warn(`No track found for trackCookie ${req.trackCookie}`);
            await createTrack(req, res, next);
            return;
        }
        logger.info(`Found track with trackCookie ${req.trackCookie}`);
        res.status(200).send({ value: track.trackCookie, message: 'Track found' });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createTrack,
    validateTrack,
}