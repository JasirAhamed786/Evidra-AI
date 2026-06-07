const { env } = require('../config/env');
const fs = require('fs');
const path = require('path');
const { Report } = require('../models/report');
const { logEvent } = require('../services/logger');

async function getReportController(req, res, next) {
  try {
    const { id } = req.params;

    if (process.env.MONGODB_URI) {
      const report = await Report.findOne({ reportId: id }).lean();
      if (!report) return res.status(404).json({ error: { message: 'Report not found' } });
      return res.json(report);
    }

    const filePath = path.join(__dirname, '..', env.REPORT_FALLBACK_DIR, `${id}.json`);
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: { message: 'Report not found' } });

    const raw = fs.readFileSync(filePath, 'utf8');
    return res.json(JSON.parse(raw));
  } catch (err) {
    next(err);
  }
}

async function listReportsController(_req, res, next) {
  try {
    if (process.env.MONGODB_URI) {
      const reports = await Report.find({}).sort({ generatedAt: -1 }).limit(50).lean();
      return res.json({ reports });
    }

    const dir = path.join(__dirname, '..', env.REPORT_FALLBACK_DIR);
    if (!fs.existsSync(dir)) return res.json({ reports: [] });

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
    const reports = files
      .slice(0, 50)
      .map((f) => {
        const raw = fs.readFileSync(path.join(dir, f), 'utf8');
        return JSON.parse(raw);
      })
      .sort((a, b) => (a.generatedAt < b.generatedAt ? 1 : -1));

    return res.json({ reports });
  } catch (err) {
    next(err);
  }
}

module.exports = { getReportController, listReportsController };

