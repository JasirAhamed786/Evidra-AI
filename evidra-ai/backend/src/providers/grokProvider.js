const axios = require('axios');
const { env } = require('../config/env');
const { logEvent } = require('../services/logger');

function buildExtractionPrompt({ chunkText }) {
  return `You are an Evidence-Driven Enterprise System Discovery Agent.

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

**Document Text:**
${chunkText}

**Return ONLY the JSON object with the "systems" array - no other text.**`;
}

async function extractSystems({ requestId, chunkText, sourceDocument }) {
  const prompt = buildExtractionPrompt({ chunkText });

  logEvent({
    event: 'RAW_GROK_REQUEST',
    requestId,
    meta: {
      sourceDocument,
      chunkLength: chunkText?.length || 0,
      promptChars: prompt?.length || 0,
    },
  });
  if (!env.GROK_API_KEY) {
    throw new Error('Missing GROK_API_KEY');
  }

  // Endpoint format depends on Grok provider. Use a generic /chat/completions style if available.
  const url = 'https://api.x.ai/v1/chat/completions';

  const body = {
    model: 'grok-beta',
    messages: [
      { role: 'user', content: prompt },
    ],
    temperature: 0.1,
    max_tokens: 2048,
  };

  try {
    const resp = await axios.post(url, body, {
      timeout: 60000,
      headers: { Authorization: `Bearer ${env.GROK_API_KEY}` },
    });

    const content = resp?.data?.choices?.[0]?.message?.content || '';

    logEvent({
      event: 'RAW_GROK_RESPONSE',
      requestId,
      meta: {
        sourceDocument,
        responseChars: content.length,
        firstChars: content.substring(0, 200),
      },
    });


    logEvent({
      event: 'Grok Raw Response',
      requestId,
      meta: { responseLength: content.length, firstChars: content.substring(0, 200) },
    });

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch (parseErr) {
      // Try to extract JSON from markdown or wrapped text
      let cleanText = content.trim();
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.replace(/```json\n?/, '').replace(/\n?```$/, '');
      } else if (cleanText.startsWith('```')) {
        cleanText = cleanText.replace(/```\n?/, '').replace(/\n?```$/, '');
      }

      const m = cleanText.match(/\{[\s\S]*\}/);
      if (m) {
        parsed = JSON.parse(m[0]);
      } else {
        logEvent({ event: 'Grok JSON Parse Failed', requestId, meta: { response: content } });
        parsed = { systems: [] };
      }
    }

    logEvent({
      event: 'PARSED_GROK_RESPONSE',
      requestId,
      meta: {
        sourceDocument,
        parsedSystemCount: Array.isArray(parsed?.systems) ? parsed.systems.length : 0,
        hasParsed: Boolean(parsed),
      },
    });

    const systems = Array.isArray(parsed?.systems) ? parsed.systems : [];

    
    // Ensure systemId exists on each system
    const enrichedSystems = systems.map((s, idx) => ({
      ...s,
      systemId: s.systemId || `grok_${sourceDocument}_${idx}_${Date.now()}`,
      sourceDocument: s.sourceDocument || sourceDocument,
    }));

    logEvent({
      event: 'Grok Extraction Success',
      requestId,
      meta: { systemCount: enrichedSystems.length },
    });

    return { systems: enrichedSystems };
  } catch (error) {
    logEvent({
      event: 'Grok API Error',
      requestId,
      meta: { error: error.message, status: error.response?.status },
    });
    throw error;
  }
}

module.exports = { extractSystems };

