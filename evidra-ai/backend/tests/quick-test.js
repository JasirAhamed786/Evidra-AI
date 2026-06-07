/**
 * Standalone LLM Extraction Test
 * Tests the LLM provider directly without needing MongoDB or file uploads
 */

require('dotenv').config();

const { extractSystems: extractGemini } = require('../src/providers/geminiProvider');

async function testGeminiExtraction() {
  console.log('\n📋 Testing Gemini Extraction\n');

  if (!process.env.GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY not set in .env');
    process.exit(1);
  }

  const testCases = [
    {
      name: 'Salesforce Mention',
      text: `Our company uses Salesforce for customer relationship management. 
             Salesforce CRM handles all our sales processes and customer data.
             We authenticate via OAuth2 with Okta.`,
    },
    {
      name: 'Multiple Systems',
      text: `We operate multiple enterprise systems:
      - Salesforce for CRM (OAuth2 authentication)
      - NetSuite ERP for finance and operations
      - Snowflake for data warehouse
      - Okta for identity management
      All systems are critical to business operations.`,
    },
    {
      name: 'Sparse Mention',
      text: `We recently implemented some new systems including Workday for HR management.
             It uses SAML SSO for user authentication.`,
    },
  ];

  for (const testCase of testCases) {
    console.log(`\n🔍 Test: ${testCase.name}`);
    console.log('─'.repeat(50));

    try {
      const result = await extractGemini({
        requestId: `test_${Date.now()}`,
        chunkText: testCase.text,
        sourceDocument: 'test.md',
      });

      if (!result || !Array.isArray(result.systems)) {
        console.log('❌ Invalid response format');
        continue;
      }

      console.log(`✅ Found ${result.systems.length} system(s)`);

      result.systems.forEach((sys, idx) => {
        console.log(`\n   System ${idx + 1}: ${sys.name}`);
        console.log(`   ├─ Category: ${sys.category || '(not specified)'}`);
        console.log(`   ├─ Auth: ${sys.authenticationMethod || '(not specified)'}`);
        console.log(`   ├─ Confidence: ${sys.confidence}%`);
        console.log(`   ├─ Criticality: ${sys.criticality || '(not specified)'}`);
        console.log(`   ├─ Entities: ${sys.keyEntities?.length || 0} identified`);
        console.log(`   └─ Evidence: "${sys.sourceEvidence?.substring(0, 50)}..."`);
      });
    } catch (error) {
      console.log(`❌ Error: ${error.message}`);
      if (error.response?.status === 429) {
        console.log('   (Rate limited - wait and try again)');
      }
    }

    // Wait between requests to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log('\n✅ Test completed\n');
}

// Run test
testGeminiExtraction().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
