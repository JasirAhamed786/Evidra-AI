const fs = require('fs');
const path = require('path');
const { env } = require('../config/env');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function ensureDirs() {
  const base = path.join(__dirname, '..');

  ensureDir(path.join(base, env.UPLOAD_DIR));
  ensureDir(path.join(base, env.LOG_DIR));
  ensureDir(path.join(base, env.REPORT_FALLBACK_DIR));
  ensureDir(path.join(base, env.AUDIT_FALLBACK_DIR));
}

module.exports = { ensureDirs };

