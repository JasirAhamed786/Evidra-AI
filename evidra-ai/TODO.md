# TODO

## Task: Level 1 Systems Discovery (evidence-based) completion

### Step 1 — Add image ingestion + OCR
- [ ] Update backend document parsing to support common image types (png/jpg/jpeg/tiff/bmp).
- [ ] Add OCR dependency and implement OCR extraction (turn images into text).
- [ ] Ensure OCR text becomes part of `doc.text` so existing chunk+LLM extraction works.

### Step 2 — Strengthen validation to reduce false positives
- [ ] Update `validateAndScore.js` to verify that `sourceEvidence` actually contains/overlaps key claims (at least the `name` or keyEntities terms).
- [ ] If evidence does not overlap the claim text, force `needsReview=true`, cap `confidence` < 70, and mark `validationStatus='invalid'`.
- [ ] Ensure uncertain findings get a clear `confidenceReason` describing missing overlap.

### Step 3 — Align confidence semantics with explicit vs inferred
- [ ] Adjust prompts (Gemini/Grok) and/or validator logic so that confidence bands better match the requirement.
- [ ] Add/extend tests to cover: missing evidence, evidence present but weak overlap, explicit evidence => higher confidence.

### Step 4 — Add evaluation hook for “80%+ of systems mentioned”
- [ ] Create a small evaluation dataset under `backend/src/tests/fixtures` (or a script) using the existing sample docs.
- [ ] Implement a recall measurement harness to ensure extraction coverage.
- [ ] Track results in test output.

