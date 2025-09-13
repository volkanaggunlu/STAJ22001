const logger = require('../logger/logger');
const User = require('../models/user.js');
const { ValidationError } = require('../errors/errors.js');
const isValidObjectId = require('../validation/isValidObjectId.js');

const getUserById = async (req, res, next) => {
    logger.verbose('getUserById called');
    try {
        logger.debug(`getUserById called with id: ${req.params.id}`);

        if (!isValidObjectId(req.params.id)) {
            throw new ValidationError('Invalid id: ' + req.params.id);
        }

        const user = await User.findById(req.params.id);
        if (!user) {
            throw new ValidationError('User not found');
        }
        logger.info('Got user with id ' + req.params.id);
        res.send(user);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getUserById
};