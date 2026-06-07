const mongoose = require('mongoose');

const SystemSchema = new mongoose.Schema(
  {
    systemId: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, default: '' },
    authenticationMethod: { type: String, default: '' },
    keyEntities: { type: [String], default: [] },
    businessProcesses: { type: [String], default: [] },
    criticality: { type: String, default: '' },
    confidence: { type: Number, default: 0 },
    confidenceReason: { type: String, default: '' },
    sourceDocument: { type: String, default: '' },
    sourceEvidence: { type: String, default: '' },
    needsReview: { type: Boolean, default: false },
    validationStatus: { type: String, enum: ['valid', 'invalid'], default: 'valid' },
  },
  { _id: false }
);

const ReportSchema = new mongoose.Schema({
  reportId: { type: String, required: true, index: true },
  generatedAt: { type: Date, required: true },
  systems: { type: [SystemSchema], default: [] },
});

let Report;
try {
  Report = mongoose.model('Report');
} catch {
  Report = mongoose.model('Report', ReportSchema);
}

module.exports = { Report };

