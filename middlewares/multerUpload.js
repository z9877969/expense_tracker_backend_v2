const multer = require('multer');
const path = require('path');
const { dirPath } = require('../helpers/filesTools');

const multerConfig = multer.diskStorage({
  destination: dirPath.tmp,
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({
  storage: multerConfig,
  limits: {
    fieldSize: 1024 * 1024 * 1.6,
    fileSize: 1024 * 1024 * 1.6,
  },
});

module.exports = {
  upload,
};
