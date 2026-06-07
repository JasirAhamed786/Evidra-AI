const { z } = require('zod');
const crypto = require('crypto');
const { logEvent } = require('../../services/logger');
const { validateEvidenceOverlap } = require('./validateEvidenceOverlap');

const SystemFindingSchema = z
  .object({
    systemId: z.string().optional(),
    name: z.string().min(1),
    category: z.string().optional().default(''),
    authenticationMethod: z.string().optional().default(''),
    keyEntities: z.array(z.string()).optional().default([]),
    businessProcesses: z.array(z.string()).optional().default([]),
    criticality: z.string().optional().default(''),
    confidence: z.number().int().min(0).max(100).optional().default(75),
    confidenceReason: z.string().optional().default(''),
    sourceDocument: z.string().min(1),
    sourceEvidence: z.string().min(1),
    needsReview: z.boolean().optional().default(false),
    validationStatus: z.enum(['valid', 'invalid']).optional().default('valid'),
  })
  .passthrough();

function generateSystemId(finding) {
  // Generate a deterministic ID based on system name and document
  if (finding.systemId && finding.systemId.trim().length > 0) {
    return finding.systemId;
  }
  
  const hash = crypto
    .createHash('sha256')
    .update(`${finding.name}_${finding.sourceDocument}`)
    .digest('hex')
    .substring(0, 12);

  return `sys_${hash}`;
}

function normalizeArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter((item) => item.length > 0);
}

function computeNeedsReview(f) {
  if (typeof f.confidence !== 'number') return true;
  return f.confidence < 70 || f.needsReview === true;
}

function validateFinding(f) {
  // Zero hallucination policy: evidence must exist.
  const hasEvidence = typeof f.sourceEvidence === 'string' && f.sourceEvidence.trim().length > 0;
  const hasMention = typeof f.name === 'string' && f.name.trim().length > 0;

  if (!hasMention || !hasEvidence) {
    return {
      ...f,
      needsReview: true,
      validationStatus: 'invalid',
      confidence: Math.min(f.confidence || 0, 69),
      confidenceReason: f.confidenceReason || 'Missing evidence for system mention/name.',
    };
  }

  // If confidence is below 70, mark needsReview.
  const needsReview = computeNeedsReview(f);
  return {
    ...f,
    needsReview,
    validationStatus: needsReview ? 'invalid' : 'valid',
  };
}

function normalizeScore(f) {
  let c = Number.isFinite(f.confidence) ? f.confidence : 75;
  c = Math.max(0, Math.min(100, c));
  return c;
}

function validateAndScore({ requestId, candidateFindings }) {
  logEvent({
    event: 'VALIDATION_INPUT',
    requestId,
    meta: {
      candidateFindings: Array.isArray(candidateFindings) ? candidateFindings.length : 0,
      sampleNames: (candidateFindings || []).slice(0, 5).map((f) => f?.name || f?.systemId || '').filter(Boolean),
    },
  });
  const mapped = [];

  for (const raw of candidateFindings || []) {
    try {
      const parsed = SystemFindingSchema.parse(raw);

      // Generate systemId if missing
      parsed.systemId = generateSystemId(parsed);

      // Normalize arrays
      parsed.keyEntities = normalizeArray(parsed.keyEntities);
      parsed.businessProcesses = normalizeArray(parsed.businessProcesses);

      parsed.confidence = normalizeScore(parsed);

      // Ensure confidenceReason exists.
      if (!parsed.confidenceReason || !parsed.confidenceReason.trim()) {
        parsed.confidenceReason = `Extracted system "${parsed.name}" from document`;
      }

      let validated = validateFinding(parsed);

      // Evidence overlap check: reduce false positives by ensuring the claimed system name/key entities
      // appears in the provided evidence chunk.
      if (!validated.needsReview) {
        const overlap = validateEvidenceOverlap({ finding: validated });
        if (!overlap.ok) {
          validated = {
            ...validated,
            needsReview: true,
            validationStatus: 'invalid',
            confidence: Math.max(40, validated.confidence + overlap.confidenceAdjustment),
            confidenceReason: overlap.reason || validated.confidenceReason,
          };
        }
      }

      mapped.push(validated);
      if (validated.needsReview) {
        logEvent({
          event: 'REJECTED_SYSTEMS',
          requestId,
          meta: {
            systemId: validated.systemId,
            name: validated.name,
            rejectionReason: validated.confidenceReason || '',
            confidence: validated.confidence,
          },
        });
      }

    } catch (err) {
      // Skip invalid payloads entirely; no hallucination.
      const fallback = {
        systemId: raw?.systemId || `unknown_${Date.now()}`,
        name: raw?.name || 'Unknown System',
        category: raw?.category || '',
        authenticationMethod: raw?.authenticationMethod || '',
        keyEntities: normalizeArray(raw?.keyEntities),
        businessProcesses: normalizeArray(raw?.businessProcesses),
        criticality: raw?.criticality || '',
        confidence: 0,
        confidenceReason: `Invalid response schema: ${err.message.substring(0, 100)}`,
        sourceDocument: raw?._sourceEvidenceChunk?.sourceDocument || 'unknown',
        sourceEvidence: raw?._sourceEvidenceChunk?.text
          ? raw._sourceEvidenceChunk.text.slice(0, 400)
          : raw?.sourceEvidence || '',
        needsReview: true,
        validationStatus: 'invalid',
      };

      // Generate proper systemId for fallback too
      fallback.systemId = generateSystemId(fallback);
      mapped.push(fallback);
    }
  }

  // De-duplicate by systemId and keep highest confidence version
  const byId = new Map();
  for (const s of mapped) {
    const existing = byId.get(s.systemId);
    if (!existing || s.confidence > existing.confidence) {
      byId.set(s.systemId, s);
    }
  }

  return Array.from(byId.values()).sort((a, b) => b.confidence - a.confidence);
}

module.exports = { validateAndScore };

