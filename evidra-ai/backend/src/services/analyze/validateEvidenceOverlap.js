function normalizeSpaces(s) {
  return String(s || '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function containsAnyNormalizedEvidence(haystack, needles) {
  const H = normalizeSpaces(haystack);
  if (!H) return false;
  for (const n of needles || []) {
    const N = normalizeSpaces(n);
    if (!N) continue;
    if (N.length < 3) continue;
    if (H.includes(N)) return true;
  }
  return false;
}

function buildClaimTerms(f) {
  const terms = [];
  if (f?.name) terms.push(f.name);
  for (const e of f?.keyEntities || []) terms.push(e);
  return terms;
}

function validateEvidenceOverlap({ finding }) {
  const claimTerms = buildClaimTerms(finding);
  const evidence = finding?.sourceEvidence || '';

  const ok = containsAnyNormalizedEvidence(evidence, claimTerms);

  if (ok) {
    return {
      ok: true,
      confidenceAdjustment: 0,
      reason: '',
    };
  }

  return {
    ok: false,
    confidenceAdjustment: -Math.min(30, Number(finding?.confidence || 0)),
    reason:
      'sourceEvidence does not appear to overlap the claimed name/keyEntities; forcing needsReview.',
  };
}

module.exports = { validateEvidenceOverlap };

