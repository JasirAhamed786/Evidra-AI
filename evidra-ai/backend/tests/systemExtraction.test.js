const { analyzeService } = require('../src/services/analyze/analyzeService');
const { llmRouter } = require('../src/providers/llmRouter');
const { validateAndScore } = require('../src/services/analyze/validateAndScore');
const path = require('path');

/**
 * Direct extraction test - bypasses file I/O
 * Tests the LLM extraction directly with sample text
 */
async function testDirectExtraction() {
  console.log('\n=== DIRECT LLM EXTRACTION TEST ===\n');

  const sampleTexts = [
    {
      name: 'Salesforce + Okta',
      text: `Our enterprise uses multiple systems for operations:
      
1. Salesforce (https://salesforce.com) - Cloud-based CRM platform
   - Used for sales management and customer relationship management
   - Authentication: OAuth2 via Okta
   - Key entities: Accounts, Contacts, Opportunities, Tasks
   - Criticality: Critical to business operations
   
2. Okta Identity Management - SSO and authentication provider
   - Provides SAML-based single sign-on for all applications
   - Authentication method: SAML 2.0
   - Business processes: User authentication, Multi-factor authentication
   - Criticality: Critical
   
3. NetSuite ERP System
   - Enterprise resource planning for finance and operations
   - Authentication: API Key-based integration
   - Key entities: GL Accounts, Journals, Invoices, Purchase Orders
   - Business processes: General ledger, Accounts payable, Accounts receivable
   - Criticality: High`,
    },
    {
      name: 'Data Warehouse',
      text: `We maintain a Snowflake data warehouse on cloud for analytics:
      - Snowflake (https://snowflake.com) is our primary data warehouse
      - It's accessed via SQL and Python APIs
      - Authentication uses service accounts with JWT tokens
      - Stores 500+ tables with customer, transactional, and operational data
      - Business processes: Analytics, reporting, data science
      - The system is critical for executive dashboards`,
    },
  ];

  for (const sample of sampleTexts) {
    console.log(`Testing: ${sample.name}`);
    console.log('-----------------------------------');

    try {
      const result = await llmRouter.llmRouter.extractSystemsFromText({
        requestId: `test_${Date.now()}`,
        chunkText: sample.text,
        sourceDocument: sample.name,
      });

      console.log(`✓ Extraction successful`);
      console.log(`  Found ${result?.systems?.length || 0} systems`);
      
      if (result?.systems?.length > 0) {
        result.systems.forEach((sys, idx) => {
          console.log(`\n  System ${idx + 1}: ${sys.name}`);
          console.log(`    - Category: ${sys.category}`);
          console.log(`    - Auth: ${sys.authenticationMethod}`);
          console.log(`    - Confidence: ${sys.confidence}%`);
          console.log(`    - Entities: ${sys.keyEntities?.join(', ') || 'none'}`);
          console.log(`    - Processes: ${sys.businessProcesses?.join(', ') || 'none'}`);
          console.log(`    - Criticality: ${sys.criticality}`);
          console.log(`    - Evidence: "${sys.sourceEvidence?.substring(0, 60)}..."`);
        });
      } else {
        console.log('  ⚠️ No systems found!');
      }
    } catch (error) {
      console.log(`✗ Extraction failed: ${error.message}`);
    }

    console.log('\n');
  }
}

/**
 * Validation & scoring test
 */
async function testValidationAndScoring() {
  console.log('\n=== VALIDATION & SCORING TEST ===\n');

  const candidateFindings = [
    {
      name: 'Salesforce',
      category: 'CRM',
      authenticationMethod: 'OAuth2',
      keyEntities: ['Accounts', 'Contacts', 'Opportunities'],
      businessProcesses: ['Sales Management', 'CRM'],
      criticality: 'Critical',
      confidence: 95,
      confidenceReason: 'Explicitly mentioned with full context',
      sourceDocument: 'Test Doc',
      sourceEvidence: 'Salesforce (https://salesforce.com) - Cloud-based CRM platform',
      needsReview: false,
      validationStatus: 'valid',
    },
    {
      name: 'Okta',
      category: 'Security',
      authenticationMethod: 'SAML',
      keyEntities: ['Users', 'Groups'],
      businessProcesses: ['Authentication', 'SSO'],
      criticality: 'Critical',
      confidence: 92,
      confidenceReason: 'Explicitly mentioned as SSO provider',
      sourceDocument: 'Test Doc',
      sourceEvidence: 'Okta Identity Management - SSO and authentication provider',
      needsReview: false,
      validationStatus: 'valid',
    },
  ];

  try {
    const validated = validateAndScore({
      requestId: 'test_validation',
      candidateFindings,
    });

    console.log(`✓ Validation successful`);
    console.log(`  Input: ${candidateFindings.length} findings`);
    console.log(`  Output: ${validated.length} validated systems`);

    validated.forEach((sys, idx) => {
      console.log(`\n  ${idx + 1}. ${sys.name}`);
      console.log(`     ID: ${sys.systemId}`);
      console.log(`     Confidence: ${sys.confidence}% (needs review: ${sys.needsReview})`);
      console.log(`     Validation: ${sys.validationStatus}`);
    });
  } catch (error) {
    console.log(`✗ Validation failed: ${error.message}`);
  }
}

/**
 * Main test runner
 */
async function runTests() {
  console.log('🚀 Starting System Extraction Tests\n');

  try {
    await testDirectExtraction();
    await testValidationAndScoring();

    console.log('\n✓ All tests completed');
  } catch (error) {
    console.error('✗ Test execution failed:', error);
    process.exit(1);
  }
}

// Check for API keys
if (!process.env.GEMINI_API_KEY && !process.env.GROK_API_KEY) {
  console.error('⚠️  WARNING: No API keys configured');
  console.error('Set GEMINI_API_KEY or GROK_API_KEY in .env file');
  console.error('Tests will attempt to run but may fail\n');
}

// Run tests if called directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { testDirectExtraction, testValidationAndScoring };
