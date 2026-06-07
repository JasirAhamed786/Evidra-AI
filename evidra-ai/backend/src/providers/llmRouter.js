const { extractSystems: extractGemini } = require('./geminiProvider');
const { extractSystems: extractGrok } = require('./grokProvider');
const { logEvent } = require('../services/logger');

async function extractSystemsFromText({ requestId, chunkText, sourceDocument }) {
  // Try Gemini first with one retry
  let lastError = null;

  // Attempt 1: Gemini
  try {
    logEvent({
      event: 'LLM Extraction Attempt',
      requestId,
      meta: { provider: 'gemini', attempt: 1, chunkLength: chunkText.length },
    });
    const result = await extractGemini({ requestId, chunkText, sourceDocument });
    logEvent({
      event: 'LLM Extraction Success',
      requestId,
      meta: { provider: 'gemini', systemCount: result?.systems?.length || 0 },
    });
    return result;
  } catch (e1) {
    lastError = e1;
    logEvent({ event: 'Gemini Attempt 1 Failed', requestId, meta: { error: e1.message } });
  }

  // Attempt 2: Gemini retry
  try {
    logEvent({
      event: 'LLM Extraction Attempt',
      requestId,
      meta: { provider: 'gemini', attempt: 2, chunkLength: chunkText.length },
    });
    const result = await extractGemini({ requestId, chunkText, sourceDocument });
    logEvent({
      event: 'LLM Extraction Success',
      requestId,
      meta: { provider: 'gemini_retry', systemCount: result?.systems?.length || 0 },
    });
    return result;
  } catch (e2) {
    lastError = e2;
    logEvent({ event: 'Gemini Attempt 2 Failed', requestId, meta: { error: e2.message } });
  }

  // Fallback to Grok
  try {
    logEvent({
      event: 'LLM Extraction Attempt',
      requestId,
      meta: { provider: 'grok', attempt: 1, chunkLength: chunkText.length },
    });
    const result = await extractGrok({ requestId, chunkText, sourceDocument });
    logEvent({
      event: 'LLM Extraction Success (Grok Fallback)',
      requestId,
      meta: { provider: 'grok', systemCount: result?.systems?.length || 0 },
    });
    return result;
  } catch (e3) {
    lastError = e3;
    logEvent({ event: 'Grok Fallback Failed', requestId, meta: { error: e3.message } });
  }

  // All providers failed - return empty but log the issue
  logEvent({
    event: 'All LLM Providers Failed',
    requestId,
    meta: { lastError: lastError?.message || 'Unknown error', sourceDocument },
  });

  throw new Error(
  `All extraction providers failed. Last error: ${
    lastError?.message || 'Unknown'
  }`
);
}

module.exports = {
  llmRouter: {
    extractSystemsFromText,
  },
};

