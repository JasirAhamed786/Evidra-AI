import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError('');
      const r = await api.get('/report');
      setReports(r.data.reports || []);
    } catch (e) {
      setError(e?.response?.data?.error?.message || e.message || 'Failed to load reports');
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchReport = async (reportId) => {
    try {
      const r = await api.get(`/report/${reportId}`);
      setSelectedReport(r.data);
    } catch (e) {
      setError('Failed to load report details');
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin mb-4">⟳</div>
          <p className="text-slate-400">Loading reports...</p>
        </div>
      </div>
    );
  }

  if (selectedReport) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelectedReport(null)}
          className="px-4 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm"
        >
          ← Back to Reports
        </button>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">
          <h2 className="text-xl font-bold text-slate-100 mb-2">Report Details</h2>
          <p className="text-sm text-slate-400 mb-4">
            ID: <code className="bg-slate-800 px-2 py-1 rounded">{selectedReport.reportId}</code>
          </p>
          <p className="text-sm text-slate-400 mb-4">
            Generated: {new Date(selectedReport.generatedAt).toLocaleString()}
          </p>

          {selectedReport.systems.length > 0 ? (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-200">
                Systems Discovered ({selectedReport.systems.length})
              </h3>
              {selectedReport.systems.map((sys, idx) => (
                <div key={idx} className="
rounded-3xl
border
border-white/10
bg-white/[0.03]
backdrop-blur-xl
p-6
">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-slate-100">{sys.name}</h4>
                      {sys.category && (
                        <p className="text-xs text-slate-400">Category: {sys.category}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="px-4 py-2 rounded-full bg-violet-500/15 text-violet-300 text-sm font-semibold">
                        {sys.confidence}% confident
                      </div>
                      {sys.needsReview && (
                        <div className="inline-block ml-2 px-3 py-1 rounded-full text-xs font-medium bg-yellow-900/30 text-yellow-200">
                          Review needed
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                    {sys.authenticationMethod && (
                      <p className="text-slate-400">
                        <strong>Auth:</strong> {sys.authenticationMethod}
                      </p>
                    )}
                    {sys.criticality && (
                      <p className="text-slate-400">
                        <strong>Criticality:</strong> {sys.criticality}
                      </p>
                    )}
                  </div>

                  {sys.sourceEvidence && (
                    <div className="mt-4 p-4 rounded-2xl bg-slate-950/40 border border-white/5">
                      <p className="text-slate-400 font-mono text-xs mb-1">Evidence:</p>
                      <p className="italic">"{sys.sourceEvidence.substring(0, 250)}{sys.sourceEvidence.length > 250 ? '...' : ''}"</p>
                    </div>
                  )}

                  {sys.confidenceReason && (
                    <p className="text-xs text-slate-400">
                      <strong>Reason:</strong> {sys.confidenceReason}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400">No systems found in this report.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-violet-900/30 via-indigo-900/20 to-cyan-900/20 backdrop-blur-xl p-10">
  <h1 className="text-5xl font-bold text-white">
    Discovery Reports
  </h1>

  <p className="mt-3 text-lg text-slate-300">
    Browse previously generated enterprise discovery reports.
  </p>
</div>

      {error && (
        <div className="p-4 bg-red-900/20 border border-red-800 rounded text-red-200 text-sm">
          {error}
        </div>
      )}
      <div className="grid md:grid-cols-3 gap-6">
  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
    <p className="text-slate-400 text-sm">Reports Generated</p>
    <h2 className="text-5xl font-bold text-white mt-3">
      {reports.length}
    </h2>
  </div>

  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
    <p className="text-slate-400 text-sm">Systems Discovered</p>
    <h2 className="text-5xl font-bold text-white mt-3">
      {reports.reduce(
        (sum, r) => sum + (r.systems?.length || 0),
        0
      )}
    </h2>
  </div>

  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
    <p className="text-slate-400 text-sm">Latest Analysis</p>
    <h2 className="text-xl font-semibold text-white mt-3">
      {reports[0]
        ? new Date(
            reports[0].generatedAt
          ).toLocaleDateString()
        : '-'}
    </h2>
  </div>
</div>

      {reports.length === 0 ? (
        <div className="p-8 bg-slate-900/60 border border-slate-800 rounded text-center">
          <p className="text-slate-400 mb-2">No reports yet</p>
          <p className="text-slate-500 text-sm">Start by uploading documents on the Upload page</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {reports.map((report) => (
            <div
              key={report.reportId}
              onClick={() => fetchReport(report.reportId)}
              className="
group
rounded-3xl
border
border-white/10
bg-white/[0.03]
backdrop-blur-xl
p-6
cursor-pointer
transition-all
duration-300
hover:border-violet-500/30
hover:scale-[1.02]
hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]
"
            >
              <div className="flex justify-between items-center">
                <div>
  <div className="text-xl font-semibold text-white">
    Report #{report.reportId.slice(0, 8)}
  </div>

  <div className="text-slate-400 text-sm mt-2">
    {new Date(report.generatedAt).toLocaleString()}
  </div>
</div>

<div>
  <div className="px-4 py-2 rounded-full bg-violet-500/15 text-violet-300 text-sm font-semibold">
    {(report.systems || []).length} Systems
  </div>
</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

