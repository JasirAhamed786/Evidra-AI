const fs = require('fs');
const path = require('path');
const { env } = require('../config/env');
const { readLastLines } = require('../utils/logs');

async function listLogsController(_req, res, next) {
  try {
    const logPath = path.join(__dirname, '..', env.LOG_DIR, 'agent.log');
    const lines = await readLastLines(logPath, 500);
    res.json({ logs: lines });
  } catch (err) {
    next(err);
  }
}

module.exports = { listLogsController };

