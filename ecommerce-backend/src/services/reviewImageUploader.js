const multer = require('multer');
const fs = require('fs');
const path = require('path');

const logger = require('../logger/logger');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    logger.verbose(`Entering reviewImageUploader multer.diskStorage.destination`);
    try {
      logger.silly(`req.params -- in multer: ${JSON.stringify(req.params)}`);
      logger.silly(`req.body -- in multer: ${JSON.stringify(req.body)}`);
      const slug = req.params.slug

      const dir = `${process.cwd()}/public/product-images/${slug}/review`;
      fs.mkdirSync(dir, { recursive: true });
      logger.verbose(`Directory created at multer.diskStorage.destination: ${dir}`);
      cb(null, dir);
    } catch (error) {
      logger.error(`Error in multer.diskStorage.destination: ${error.message}`);
      cb(error);
    }
    logger.verbose(`Exiting reviewImageUploader multer.diskStorage.destination`);
  },
  filename: function (req, file, cb) {
    logger.verbose(`Entering reviewImageUploader multer.diskStorage.filename`);
    try {
      const filename = `${path.basename(file.originalname)}`;
      logger.verbose(`Filename generated: ${filename}`);
      req.tempFilename = filename;
      cb(null, filename);
    } catch (error) {
      logger.error(`Error in multer.diskStorage.filename: ${error.message}`);
      cb(error);
    }
    logger.verbose(`Exiting reviewImageUploader multer.diskStorage.filename`);
  }
});

const upload = multer({ storage: storage });

module.exports = upload;
