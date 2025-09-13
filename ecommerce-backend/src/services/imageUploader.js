const multer = require('multer');
const fs = require('fs');
const path = require('path');

const logger = require('../logger/logger');
const { slugify } = require('../utils/helpers');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    logger.verbose(`Entering imageUploader multer.diskStorage.destination`);
    try {
      logger.silly(`req.params: ${JSON.stringify(req.params)}`);
      logger.silly(`req.body: ${JSON.stringify(req.body)}`);
      const slug = req.params.slug || req.body.slug || (req.params.name ? slugify(req.params.name) : undefined) || (req.body.name ? slugify(req.body.name) : undefined);
      const dir = `${process.cwd()}/public/product-images/${slug}`;
      fs.mkdirSync(dir, { recursive: true });
      logger.verbose(`Directory created at multer.diskStorage.destination: ${dir}`);
      cb(null, dir);
    } catch (error) {
      logger.error(`Error in multer.diskStorage.destination: ${error.message}`);
      cb(error);
    }
    logger.verbose(`Exiting imageUploader multer.diskStorage.destination`);
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

module.exports = upload;
