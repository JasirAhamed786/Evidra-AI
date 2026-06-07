const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');

const { env } = require('./config/env');
const { ensureDirs } = require('./utils/fs');
const { requestLogger } = require('./middleware/requestLogger');
const { errorHandler } = require('./middleware/errorHandler');

const healthRoutes = require('./routes/health');
const uploadRoutes = require('./routes/upload');
const analyzeRoutes = require('./routes/analyze');
const reportRoutes = require('./routes/reports');
const logRoutes = require('./routes/logs');

const app = express();

ensureDirs();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: true, credentials: true }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

if (env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.use(requestLogger());

app.use('/api/health', healthRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/analyze', analyzeRoutes);
app.use('/api/report', reportRoutes);
app.use('/api/logs', logRoutes);

app.get('/', (_req, res) => {
  res.status(200).json({ name: 'Evidra AI Backend', version: '1.0.0', status: 'ok' });
});

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.use(errorHandler());

module.exports = app;

