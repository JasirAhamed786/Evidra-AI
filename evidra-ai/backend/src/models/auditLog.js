const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema({
  ts: { type: Date, required: true },
  requestId: { type: String, default: '' },
  event: { type: String, required: true },
  meta: { type: Object, default: {} },
});

let AuditLog;
try {
  AuditLog = mongoose.model('AuditLog');
} catch {
  AuditLog = mongoose.model('AuditLog', AuditLogSchema);
}

module.exports = { AuditLog };

