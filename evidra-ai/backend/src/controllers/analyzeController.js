const { env } = require('../config/env');
const { analyzeService } = require('../services/analyze/analyzeService');
const { logEvent } = require('../services/logger');

async function analyzeController(req, res, next) {
  try {
    const { files } = req.body || {};

    // Supported payloads:
    // 1) Multipart file objects (originalname/filename/size/...) from older clients.
    // 2) Stored references from /upload, e.g. [{ storedName: '...', originalName: '...' }, ...]
    // 3) Simple filename strings: ['<storedName>', ...]
    if (!Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ error: { message: 'Missing files array' } });
    }

    const normalizedFiles = files.map((f) => {
      if (typeof f === 'string') {
        return { filename: f, storedName: f, originalname: f, originalName: f };
      }
      return {
        ...f,
        // Upload controller returns originalName/storedName.
        storedName: f.storedName || f.filename,
        originalName: f.originalName || f.originalname,
        // Also set the legacy field names expected by parseDocuments.
        filename: f.filename || f.storedName,
        originalname: f.originalname || f.originalName,
      };
    });

    logEvent({ event: 'AI Request', requestId: req.requestId, meta: { fileCount: normalizedFiles.length } });

    const report = await analyzeService({ requestId: req.requestId, files: normalizedFiles });

    logEvent({ event: 'Report Generated', requestId: req.requestId, meta: { reportId: report.reportId } });

    res.status(200).json(report);
  } catch (err) {
    next(err);
  }
}

module.exports = { analyzeController };

