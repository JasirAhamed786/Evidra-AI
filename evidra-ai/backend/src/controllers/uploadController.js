const fs = require('fs');
const path = require('path');
const { env } = require('../config/env');
const { logEvent } = require('../services/logger');
const { validateUploadFiles } = require('../services/uploadService');

async function uploadController(req, res, next) {
  try {
    logEvent({ event: 'Upload Started', requestId: req.requestId });

    const files = req.files || [];
    const validation = validateUploadFiles(files);

    if (!validation.ok) {
      return res.status(400).json({
        error: {
          message: validation.message,
        },
      });
    }

    const uploadDir = path.join(__dirname, '..', env.UPLOAD_DIR);
    const savedFiles = files.map((f) => ({
      originalName: f.originalname,
      storedName: f.filename,
      size: f.size,
      path: path.join(uploadDir, f.filename),
      mimeType: f.mimetype,
    }));

    logEvent({ event: 'Upload Completed', requestId: req.requestId, meta: { count: savedFiles.length } });

    res.status(201).json({
      ok: true,
      files: savedFiles.map((f) => ({
        originalName: f.originalName,
        storedName: f.storedName,
        mimeType: f.mimeType,
        size: f.size,
      })),
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { uploadController };

