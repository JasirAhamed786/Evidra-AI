const { llmRouter } = require('../providers/llmRouter');

describe('llmRouter fallback smoke', () => {
  test('returns systems array even on failure', async () => {
    const res = await llmRouter.extractSystemsFromText({
      requestId: 't2',
      chunkText: 'Salesforce OAuth integration',
      sourceDocument: 'doc',
    });

    expect(res).toHaveProperty('systems');
    expect(Array.isArray(res.systems)).toBe(true);
  });
});

