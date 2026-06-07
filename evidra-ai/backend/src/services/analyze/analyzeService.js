const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { env } = require('../../config/env');
const { logEvent } = require('../../services/logger');

const { connectMongo } = require('../db/mongo');
const { parseDocuments } = require('./parseDocuments');
const { chunkText } = require('./chunkText');
const { llmRouter } = require('../../providers/llmRouter');
const { validateAndScore } = require('./validateAndScore');
const { persistReport } = require('./persistReport');

async function analyzeService({ requestId, files }) {
  await connectMongo();

  const reportId = uuidv4();
  const generatedAt = new Date();

  logEvent({
    event: 'Analysis Started',
    requestId,
    meta: { reportId, fileCount: files.length },
  });

  const parsedDocs = await parseDocuments({ requestId, files });

  logEvent({
    event: 'Documents Parsed',

    requestId,
    meta: {
      totalDocs: parsedDocs.length,
      totalTextLength: parsedDocs.reduce((sum, d) => sum + d.text.length, 0),
    },
  });

  // Evidence-based extraction: run LLM per chunk, then validate.
  const allChunks = [];
  for (const doc of parsedDocs) {
    if (!doc.text || doc.text.trim().length === 0) {
      logEvent({
        event: 'Empty Document',
        requestId,
        meta: { document: doc.sourceName },
      });
      continue;
    }

    const chunks = chunkText(doc.text, { chunkSize: 2200, overlap: 250 });
    logEvent({
      event: 'CHUNK_COUNT',
      requestId,
      meta: { document: doc.sourceName, chunkCount: chunks.length },
    });

    for (let i = 0; i < chunks.length; i++) {
      allChunks.push({
        sourceDocument: doc.sourceName,
        chunkIndex: i,
        text: chunks[i],
      });
    }
  }

  logEvent({
    event: 'Chunking Complete',
    requestId,
    meta: { totalChunks: allChunks.length },
  });

  const candidateFindings = [];
  let extractionErrorCount = 0;
  let extractionSuccessCount = 0;

  for (let idx = 0; idx < allChunks.length; idx++) {
    const chunk = allChunks[idx];

    try {
      const extraction = await llmRouter.extractSystemsFromText({
        requestId,
        chunkText: chunk.text,
        sourceDocument: chunk.sourceDocument,
      });

      if (Array.isArray(extraction?.systems) && extraction.systems.length > 0) {
        extractionSuccessCount++;
        candidateFindings.push(
          ...extraction.systems.map((s) => ({ ...s, _sourceEvidenceChunk: chunk }))
        );
        logEvent({
          event: 'Chunk Extraction Success',
          requestId,
          meta: {
            chunkIndex: idx,
            totalChunks: allChunks.length,
            systemsFound: extraction.systems.length,
          },
        });
      } else {
        logEvent({
          event: 'No Systems in Chunk',
          requestId,
          meta: {
            chunkIndex: idx,
            sourceDocument: chunk.sourceDocument,
          },
        });
      }
    } catch (e) {
      extractionErrorCount++;
      logEvent({
        event: 'Chunk Extraction Error',
        requestId,
        meta: {
          chunkIndex: idx,
          error: e.message,
        },
      });
    }
  }

  logEvent({
    event: 'LLM Extraction Summary',
    requestId,
    meta: {
      totalChunks: allChunks.length,
      successfulChunks: extractionSuccessCount,
      failedChunks: extractionErrorCount,
      candidateFindings: candidateFindings.length,
    },
  });

  const systems = validateAndScore({ requestId, candidateFindings });

  logEvent({
    event: 'Validation & Scoring Complete',
    requestId,
    meta: {
      totalFindings: candidateFindings.length,
      validatedSystems: systems.length,
      systemsNeedingReview: systems.filter((s) => s.needsReview).length,
    },
  });

  const report = {
    reportId,
    generatedAt: generatedAt.toISOString(),
    systems,
  };

  await persistReport({ requestId, report });

  logEvent({
    event: 'Report Persisted',
    requestId,
    meta: { reportId, systemCount: systems.length },
  });

  return report;
}

module.exports = { analyzeService };

