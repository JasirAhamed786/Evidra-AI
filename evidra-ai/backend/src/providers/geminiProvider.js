const axios = require('axios');
const { env } = require('../config/env');
const { logEvent } = require('../services/logger');

function buildExtractionPrompt({ chunkText }) {
  // JSON-only structured prompt with explicit extraction instructions.
  const systemPrompt = `You are an Evidence-Driven Enterprise System Discovery Agent.

Your ONLY job is to extract enterprise systems mentioned in the provided document text.

**CRITICAL RULES:**
1. Never hallucinate, invent, or assume systems not explicitly mentioned
2. Extract ONLY systems you find direct textual evidence for
3. For each system, include the exact quote from the text as sourceEvidence
4. If a field cannot be determined from the text, use empty string ""
5. Always return valid JSON only - no markdown, no explanations
6. Confidence: 95+ for explicit mentions, 70-90 for inferred, <70 if uncertain

**System Categories:** CRM, ERP, Data Warehouse, Accounting, HRIS, Supply Chain, Analytics, Communication, Storage, Database, Security, Integration Platform, Project Management, Document Management, Other

**Authentication Methods:** OAuth2, API Key, Basic Auth, SAML, JWT, OAuth, SSO, Service Account, Other

**Output Format:**
Return ONLY a valid JSON object with this exact structure:
{
  "systems": [
    {
      "systemId": "unique_id_from_text_or_generated",
      "name": "Exact system name from text",
      "category": "CRM|ERP|Other|...",
      "authenticationMethod": "OAuth2|API Key|...",
      "keyEntities": ["entity1", "entity2"],
      "businessProcesses": ["process1", "process2"],
      "criticality": "Critical|High|Medium|Low",
      "confidence": 85,
      "confidenceReason": "Why you're confident in this extraction",
      "sourceDocument": "document_name",
      "sourceEvidence": "exact quote from text",
      "needsReview": false,
      "validationStatus": "valid"
    }
  ]
}

**Examples from text:**
- If text says "We use Salesforce for CRM" → extract Salesforce as CRM system with high confidence
- If text mentions "NetSuite handles our ERP" → extract NetSuite as ERP with high confidence  
- If uncertain about a field, use "" or reasonable default, set confidence 60-70, needsReview: true`;

  const userPrompt = `Extract ALL enterprise systems mentioned in this document text. Return ONLY valid JSON.

**Document Text:**
${chunkText}

**Return ONLY the JSON object with the "systems" array - no other text.**`;

  return { systemPrompt, userPrompt };
}

async function extractSystems({ requestId, chunkText, sourceDocument }) {
  const prompt = buildExtractionPrompt({ chunkText });

  // Required instrumentation markers
  logEvent({
    event: 'RAW_GEMINI_REQUEST',
    requestId,
    meta: {
      sourceDocument,
      chunkLength: chunkText?.length || 0,
      // Avoid logging full prompt text
      promptChars: prompt?.systemPrompt?.length || 0,
    },
  });
  if (!env.GEMINI_API_KEY) {
    throw new Error('Missing GEMINI_API_KEY');
  }

  // Use gemini-3.5-flash - latest and most reliable model
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;

  const body = {
    systemInstruction: {
      parts: [{ text: prompt.systemPrompt }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt.userPrompt }],
      },
    ],
    generationConfig: {
  temperature: 0.1,
  maxOutputTokens: 8192,
  responseMimeType: "application/json"
},
  };

  try {
    const resp = await axios.post(url, body, { timeout: 60000 });
    console.log(
  "Gemini Finish Reason:",
  resp?.data?.candidates?.[0]?.finishReason
);
    const text = resp?.data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '';

    logEvent({
      event: 'RAW_GEMINI_RESPONSE',
      requestId,
      meta: {
        sourceDocument,
        responseChars: text.length,
        firstChars: text.substring(0, 200),
      },
    });

    logEvent({
      event: 'Gemini Raw Response',
      requestId,
      meta: { responseLength: text.length, firstChars: text.substring(0, 200) },
    });

   let parsed = { systems: [] };

try {
  let cleanText = (text || '').trim();

  // Remove markdown code fences
  cleanText = cleanText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '');

  // Extract JSON object from wrapped text
  const match = cleanText.match(/\{[\s\S]*\}/);

  if (match) {
    parsed = JSON.parse(match[0]);
  } else {
    parsed = JSON.parse(cleanText);
  }

  console.log('\n===== PARSED GEMINI OBJECT =====');
  console.dir(parsed, { depth: null });
  console.log('================================\n');

} catch (err) {
  console.error('JSON PARSE ERROR:', err.message);
  console.error('RAW RESPONSE:', text);

  logEvent({
    event: 'Gemini JSON Parse Failed',
    requestId,
    meta: {
      error: err.message,
      response: (text || '').substring(0, 1000),
    },
  });

  parsed = { systems: [] };
}

    logEvent({
      event: 'PARSED_GEMINI_RESPONSE',
      requestId,
      meta: {
        sourceDocument,
        parsedSystemCount: Array.isArray(parsed?.systems) ? parsed.systems.length : 0,
        hasParsed: Boolean(parsed),
      },
    });
const systems =
  Array.isArray(parsed?.systems)
    ? parsed.systems
    : Array.isArray(parsed?.Systems)
    ? parsed.Systems
    : Array.isArray(parsed?.results)
    ? parsed.results
    : Array.isArray(parsed?.findings)
    ? parsed.findings
    : [];

console.log('===== SYSTEM EXTRACTION DEBUG =====');
console.log('Parsed Keys:', Object.keys(parsed || {}));
console.log('Systems Exists:', !!parsed?.systems);
console.log('Is Array:', Array.isArray(parsed?.systems));
console.log('System Count:', systems.length);
console.log('First System:', systems[0]);
console.log('===================================');
    

    // Ensure systemId exists on each system
    const enrichedSystems = systems.map((s, idx) => ({
      ...s,
      systemId: s.systemId || `gemini_${sourceDocument}_${idx}_${Date.now()}`,
      sourceDocument: s.sourceDocument || sourceDocument,
    }));

    logEvent({
      event: 'Gemini Extraction Success',
      requestId,
      meta: { systemCount: enrichedSystems.length },
    });

    return { systems: enrichedSystems };
  } catch (error) {
    const status = error.response?.status;
    const isQuotaError = status === 429;
    const isNotFoundError = status === 404;

    logEvent({
      event: 'Gemini API Error',
      requestId,
      meta: {
        error: error.message,
        status,
        isQuotaError,
        isNotFoundError,
        errorCode: error.response?.data?.error?.code,
      },
    });

    throw error;
  }
}

module.exports = { extractSystems };

