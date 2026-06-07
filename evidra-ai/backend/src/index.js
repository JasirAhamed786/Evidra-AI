const app = require('./app');

const { env } = require('./config/env');
const { connectMongo } = require('./services/db/mongo');
const { logEvent } = require('./services/logger');
const { ensureDirs } = require('./utils/fs');

// Ensure directories exist
ensureDirs();

// Initialize database connection
(async () => {
  try {
    await connectMongo();
  } catch (e) {
    logEvent({ event: 'Startup - Mongo init failed', requestId: 'startup', meta: { error: e.message } });
  }

  // Start server
  app.listen(env.PORT, () => {
    logEvent({ event: 'Server Started', requestId: 'startup', meta: { port: env.PORT, env: env.NODE_ENV } });
    // eslint-disable-next-line no-console
    console.log(`✓ Evidra AI backend listening on port ${env.PORT} (${env.NODE_ENV})`);
  });
})();

