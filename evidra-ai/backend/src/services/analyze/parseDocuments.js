const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const { parseCsv } = require('./parseCsv');
const { ocrImage } = require('./ocrImage');
const { env } = require('../../config/env');
const { logEvent } = require('../../services/logger');

async function parsePdf(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return data.text || '';
}

async function parseTxt(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

async function parseMarkdown(filePath) {
  // Keep it simple: treat as text.
  return fs.readFileSync(filePath, 'utf8');
}

async function parseAny(filePath, ext) {
  if (ext === '.pdf') return parsePdf(filePath);
  if (ext === '.txt') return parseTxt(filePath);
  if (ext === '.md' || ext === '.markdown') return parseMarkdown(filePath);

  if (ext === '.csv') {
    const rows = await parseCsv(filePath);
    return rows.map((r) => JSON.stringify(r)).join('\n');
  }

  // Image ingestion + OCR
  if (
    ext === '.png' ||
    ext === '.jpg' ||
    ext === '.jpeg' ||
    ext === '.tif' ||
    ext === '.tiff' ||
    ext === '.bmp'
  ) {
    return ocrImage(filePath, ext);
  }

  return '';
}

function getExt(name) {
  const idx = name.lastIndexOf('.');
  return idx >= 0 ? name.slice(idx).toLowerCase() : '';
}

async function parseDocuments({ requestId, files }) {
  logEvent({ event: 'Parsing Started', requestId, meta: { fileCount: Array.isArray(files) ? files.length : 0 } });

  const parsed = [];
  for (const f of files) {
    const storedName = f.storedName || f.filename || f.name;
    const originalName = f.originalName || f.originalname || f.name;

    const filePath = path.join(__dirname, '..', '..', env.UPLOAD_DIR, storedName);
    const ext = getExt(originalName || storedName);

    try {
      if (!fs.existsSync(filePath)) {
        logEvent({
          event: 'File Missing For Parsing',
          requestId,
          meta: { storedName, originalName, filePath, ext },
        });
        parsed.push({ sourceName: originalName || storedName, text: '' });
        continue;
      }

      const text = await parseAny(filePath, ext);
      const cleaned = text || '';

      logEvent({
        event: 'EXTRACTED_TEXT',
        requestId,
        meta: {
          sourceName: originalName || storedName,
          extractedChars: cleaned.length,
          extractedPreview: cleaned.substring(0, 200),
        },
      });

      logEvent({
        event: 'DOCUMENT_LENGTH',
        requestId,
        meta: {
          sourceName: originalName || storedName,
          length: cleaned.length,
        },
      });

      parsed.push({ sourceName: originalName || storedName, text: cleaned });
    } catch (e) {
      logEvent({ event: 'Parsing Error', requestId, meta: { file: storedName, message: e.message } });
      parsed.push({ sourceName: originalName || storedName, text: '' });
    }
  }

  const totalChars = parsed.reduce((sum, d) => sum + (d.text?.length || 0), 0);
  logEvent({
    event: 'Parsing Completed',
    requestId,
    meta: { docCount: parsed.length, totalChars },
  });

  return parsed;
}

module.exports = { parseDocuments };

