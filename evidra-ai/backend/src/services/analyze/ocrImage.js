const fs = require('fs');
const path = require('path');
const { env } = require('../../config/env');

async function ocrImage(filePath, ext) {
  // If OCR dependency is not installed, return empty text.
  // This keeps the service from crashing in environments without OCR setup.
  let tesseract;
  try {
    tesseract = require('tesseract.js');
  } catch {
    return '';
  }

  const lang = env.OCR_LANG || 'eng';

  const buffer = fs.readFileSync(filePath);

  const result = await tesseract.recognize(buffer, lang, {
    // Reasonable defaults for server-side extraction.
    logger: () => {},
  });

  return result?.data?.text || '';
}

module.exports = { ocrImage };

