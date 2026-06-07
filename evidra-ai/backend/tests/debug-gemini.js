/**
 * Debug Gemini API Connection
 */

require('dotenv').config();
const axios = require('axios');

async function testGeminiConnection() {
  console.log('\n📋 Testing Gemini API Connection\n');

  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error('❌ GEMINI_API_KEY not set');
    process.exit(1);
  }

  console.log(`📝 API Key (first 20 chars): ${apiKey.substring(0, 20)}...`);
  console.log(`📝 API Key length: ${apiKey.length}\n`);

  const models = ['gemini-2.0-flash', 'gemini-3.5-flash', 'gemini-pro'];
  
  for (const model of models) {
    console.log(`\n🔍 Testing model: ${model}`);
    console.log('─'.repeat(50));

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    console.log(`URL: ${url.substring(0, 80)}...`);

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: 'Extract systems: We use Salesforce for CRM',
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 100,
      },
    };

    try {
      console.log('Sending request...');
      const response = await axios.post(url, payload, { timeout: 30000 });
      
      console.log(`✅ Success (status: ${response.status})`);
      console.log(`Response text: ${response.data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No text'}`);
      return;
    } catch (error) {
      console.log(`❌ Failed (status: ${error.response?.status})`);
      console.log(`Error: ${error.message}`);
      
      if (error.response?.data) {
        console.log(`API Response:`, JSON.stringify(error.response.data, null, 2));
      }
    }
  }

  console.log('\n⚠️  All models failed. Check API key validity.');
}

testGeminiConnection().catch(console.error);
