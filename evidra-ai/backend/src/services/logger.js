const fs = require('fs');
const path = require('path');
const { env } = require('../config/env');

let AuditLog;
try {
  // optional
  ({ AuditLog } = require('../models/auditLog'));
} catch {
  AuditLog = null;
}

function logEvent({ event, requestId = '', meta = {} }) {
  const logLine = JSON.stringify({ ts: new Date().toISOString(), requestId, event, meta });

  const logPath = path.join(__dirname, '..', env.LOG_DIR, 'agent.log');
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
  fs.appendFileSync(logPath, `${logLine}\n`, 'utf8');

  if (process.env.MONGODB_URI && AuditLog) {
    // Fire-and-forget; failures should never break the agent.
    AuditLog.create({ ts: new Date(), requestId, event, meta }).catch(() => undefined);
  }
}

module.exports = { logEvent };

