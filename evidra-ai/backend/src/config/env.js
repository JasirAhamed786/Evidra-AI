const dotenv = require('dotenv');
dotenv.config();

function toInt(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

const env = {
  PORT: toInt(process.env.PORT, 4000),
  NODE_ENV: process.env.NODE_ENV || 'development',

  MONGODB_URI: process.env.MONGODB_URI || '',

  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  GROK_API_KEY: process.env.GROK_API_KEY || '',

  MAX_FILE_SIZE_MB: toInt(process.env.MAX_FILE_SIZE_MB, 25),
  UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',

  LOG_DIR: process.env.LOG_DIR || './logs',
  REPORT_FALLBACK_DIR: process.env.REPORT_FALLBACK_DIR || './reports',
  AUDIT_FALLBACK_DIR: process.env.AUDIT_FALLBACK_DIR || './auditLogs',
};

module.exports = { env };

