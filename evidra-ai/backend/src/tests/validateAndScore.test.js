const { validateAndScore } = require('../services/analyze/validateAndScore');

describe('validateAndScore', () => {
  test('marks invalid when evidence missing', () => {
    const out = validateAndScore({
      requestId: 't1',
      candidateFindings: [
        {
          systemId: 's1',
          name: 'Salesforce',
          confidence: 95,
          confidenceReason: 'explicit',
          sourceDocument: 'doc1',
          sourceEvidence: '',
          needsReview: false,
          validationStatus: 'valid',
          category: 'CRM',
          authenticationMethod: 'OAuth',
          keyEntities: ['accounts'],
          businessProcesses: ['sales management'],
          criticality: 'high',
        },
      ],
    });

    expect(out[0].validationStatus).toBe('invalid');
    expect(out[0].needsReview).toBe(true);
  });
});

