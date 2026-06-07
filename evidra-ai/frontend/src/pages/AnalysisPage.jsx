import React from 'react';

export default function AnalysisPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Analysis Results</h1>
      <div className="mt-4 text-slate-400 text-sm">
        This demo currently focuses on Level 1 extraction. Wire /api/analyze after updating the backend to accept stored upload references.
      </div>
    </div>
  );
}

