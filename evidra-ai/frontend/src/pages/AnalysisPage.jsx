import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function AnalysisPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLatestReport();
  }, []);

  const loadLatestReport = async () => {
    try {
      const res = await api.get('/report');

      const reports = res.data?.reports || [];

      if (reports.length > 0) {
        setReport(reports[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-slate-400">
        Loading analysis...
      </div>
    );
  }

  if (!report) {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">
          <h1 className="text-3xl font-bold text-white">
            Analysis Results
          </h1>

          <p className="text-slate-400 mt-2">
            No analysis reports available.
          </p>
        </div>
      </div>
    );
  }

  const systems = report.systems || [];

  const avgConfidence =
    systems.length > 0
      ? Math.round(
          systems.reduce(
            (sum, s) => sum + (s.confidence || 0),
            0
          ) / systems.length
        )
      : 0;

  const reviewCount = systems.filter(
    (s) => s.needsReview
  ).length;

  const evidenceCount = systems.filter(
    (s) => s.sourceEvidence
  ).length;

  const highConfidence = systems.filter(
    (s) => (s.confidence || 0) >= 95
  ).length;

  return (
    <div className="space-y-8">
      {/* Hero */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-violet-900/30 via-indigo-900/20 to-cyan-900/20 backdrop-blur-xl p-10">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 className="text-5xl font-bold text-white">
              Analysis Results
            </h1>

            <p className="mt-3 text-slate-300 text-lg">
              Evidence-backed enterprise system discovery
              and validation.
            </p>
          </div>

          <div className="px-5 py-3 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300">
            Systems Intelligence Platform
          </div>
        </div>
      </div>

      {/* Summary Cards */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-slate-400 text-sm">
            Systems Found
          </div>

          <div className="text-5xl font-bold text-white mt-3">
            {systems.length}
          </div>

          <div className="text-slate-500 mt-2">
            Discovered systems
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-slate-400 text-sm">
            Average Confidence
          </div>

          <div className="text-5xl font-bold text-white mt-3">
            {avgConfidence}%
          </div>

          <div className="text-slate-500 mt-2">
            Extraction quality
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-slate-400 text-sm">
            Needs Review
          </div>

          <div className="text-5xl font-bold text-white mt-3">
            {reviewCount}
          </div>

          <div className="text-slate-500 mt-2">
            Low confidence findings
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-slate-400 text-sm">
            Evidence Coverage
          </div>

          <div className="text-5xl font-bold text-white mt-3">
            {evidenceCount}
          </div>

          <div className="text-slate-500 mt-2">
            Evidence-backed systems
          </div>
        </div>
      </div>

      {/* Pipeline */}

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">
        <h2 className="text-2xl font-semibold text-white mb-6">
          Discovery Pipeline
        </h2>

        <div className="grid md:grid-cols-5 gap-4">
          {[
            'Upload',
            'Parse',
            'Extract',
            'Validate',
            'Report',
          ].map((step, idx) => (
            <div
              key={step}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-violet-500/20 border border-violet-500/20 flex items-center justify-center text-violet-300 font-bold">
                {idx + 1}
              </div>

              <div className="mt-4 text-white font-medium">
                {step}
              </div>

              <div className="text-emerald-400 text-sm mt-1">
                Completed
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Validation */}

      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-3xl p-6 border border-emerald-500/20 bg-emerald-500/10">
          <h3 className="text-emerald-300 text-2xl font-semibold">
            High Confidence
          </h3>

          <div className="text-5xl font-bold text-white mt-3">
            {highConfidence}
          </div>

          <p className="text-slate-300 mt-3">
            Findings above 95% confidence.
          </p>
        </div>

        <div className="rounded-3xl p-6 border border-yellow-500/20 bg-yellow-500/10">
          <h3 className="text-yellow-300 text-2xl font-semibold">
            Review Required
          </h3>

          <div className="text-5xl font-bold text-white mt-3">
            {reviewCount}
          </div>

          <p className="text-slate-300 mt-3">
            Findings requiring validation.
          </p>
        </div>

        <div className="rounded-3xl p-6 border border-cyan-500/20 bg-cyan-500/10">
          <h3 className="text-cyan-300 text-2xl font-semibold">
            Evidence Based
          </h3>

          <div className="text-5xl font-bold text-white mt-3">
            {evidenceCount}
          </div>

          <p className="text-slate-300 mt-3">
            Systems with source evidence.
          </p>
        </div>
      </div>

      {/* Systems */}

      <div>
        <h2 className="text-3xl font-bold text-white mb-6">
          Latest Discovered Systems
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {systems.map((sys, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {sys.name}
                  </h3>

                  <p className="text-slate-400 mt-1">
                    {sys.category || 'Other'}
                  </p>
                </div>

                <span className="px-3 py-1 rounded-full bg-violet-500/15 text-violet-300 text-sm">
                  {sys.confidence}%
                </span>
              </div>

              {sys.authenticationMethod && (
                <p className="text-slate-300 mt-4">
                  Auth: {sys.authenticationMethod}
                </p>
              )}

              {sys.sourceEvidence && (
                <div className="mt-4 p-4 rounded-2xl bg-slate-950/40 border border-white/5">
                  <div className="text-xs text-slate-500 mb-2">
                    Evidence
                  </div>

                  <div className="text-sm text-slate-300">
                    {sys.sourceEvidence.length > 180
                      ? sys.sourceEvidence.substring(0, 180) +
                        '...'
                      : sys.sourceEvidence}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}