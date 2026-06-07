const express = require('express');
const multer = require('multer');
const path = require('path');
const { env } = require('../config/env');
const { uploadController } = require('../controllers/uploadController');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, path.join(__dirname, '..', env.UPLOAD_DIR));
  },
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: env.MAX_FILE_SIZE_MB * 1024 * 1024 },
});

router.post('/', upload.any(), uploadController);

module.exports = router;

