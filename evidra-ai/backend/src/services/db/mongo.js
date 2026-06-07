const mongoose = require('mongoose');
const { env } = require('../../config/env');
const { logEvent } = require('../../services/logger');

let connected = false;

async function connectMongo() {
  if (connected) return;
  if (!env.MONGODB_URI) return;

  try {
    await mongoose.connect(env.MONGODB_URI);
    connected = true;
    logEvent({ event: 'Mongo Connected', requestId: 'system', meta: {} });
  } catch (e) {
    connected = false;
    logEvent({ event: 'Mongo Connection Error', requestId: 'system', meta: { message: e.message } });
  }
}

module.exports = { connectMongo };

