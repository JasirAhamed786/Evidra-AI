const { validateAndScore } = require('../services/analyze/validateAndScore');

describe('Level 1 validation overlap', () => {
  test('forces needsReview when evidence does not overlap name/keyEntities', () => {
    const result = validateAndScore({
      requestId: 't1',
      candidateFindings: [
        {
          systemId: 's1',
          name: 'Acme CRM',
          category: 'CRM',
          authenticationMethod: 'OAuth',
          keyEntities: ['Customer'],
          businessProcesses: ['Sales'],
          criticality: 'High',
          confidence: 90,
          confidenceReason: 'Explicit mention',
          sourceDocument: 'doc1',
          sourceEvidence: 'This chunk talks about something else entirely.',
          needsReview: false,
          validationStatus: 'valid',
        },
      ],
    });

    expect(result[0].needsReview).toBe(true);
    expect(result[0].validationStatus).toBe('invalid');
    expect(result[0].confidence).toBeLessThan(70);
  });

  test('keeps valid when evidence overlaps name', () => {
    const result = validateAndScore({
      requestId: 't2',
      candidateFindings: [
        {
          systemId: 's1',
          name: 'Acme CRM',
          category: 'CRM',
          authenticationMethod: 'OAuth',
          keyEntities: ['Customer'],
          businessProcesses: ['Sales'],
          criticality: 'High',
          confidence: 90,
          confidenceReason: 'Explicit mention',
          sourceDocument: 'doc1',
          sourceEvidence: 'We use Acme CRM to manage Customer records.',
          needsReview: false,
          validationStatus: 'valid',
        },
      ],
    });

    expect(result[0].needsReview).toBe(false);
    expect(result[0].validationStatus).toBe('valid');
  });
});

