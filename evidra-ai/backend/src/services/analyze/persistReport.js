const fs = require('fs');
const path = require('path');
const { env } = require('../../config/env');
const { logEvent } = require('../../services/logger');

const { Report } = require('../../models/report');

async function persistReport({ requestId, report }) {
  logEvent({
    event: 'REPORT_OBJECT',
    requestId,
    meta: {
      reportId: report?.reportId,
      systemsCount: report?.systems?.length || 0,
    },
  });
  // Ensure storage directories exist.
  const fallbackPath = path.join(__dirname, '..', '..', env.REPORT_FALLBACK_DIR);
  fs.mkdirSync(fallbackPath, { recursive: true });

  const reportFile = path.join(fallbackPath, `${report.reportId}.json`);
  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2), 'utf8');

  if (process.env.MONGODB_URI) {
    try {
      await Report.create({
        reportId: report.reportId,
        generatedAt: report.generatedAt,
        systems: report.systems,
      });
      logEvent({
        event: 'REPORT_SAVE_SUCCESS',
        requestId,
        meta: { reportId: report?.reportId },
      });
    } catch (e) {
      logEvent({
        event: 'REPORT_SAVE_FAILURE',
        requestId,
        meta: { reportId: report?.reportId, message: e.message },
      });
    }
  }
}

module.exports = { persistReport };

