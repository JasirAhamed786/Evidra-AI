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

        <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-6">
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
                <div key={idx} className="p-4 bg-slate-800/40 border border-slate-700 rounded">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-slate-100">{sys.name}</h4>
                      {sys.category && (
                        <p className="text-xs text-slate-400">Category: {sys.category}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-900/30 text-blue-200">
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
                    <div className="bg-slate-900/80 p-2 rounded text-xs text-slate-300 border-l-2 border-slate-600 mb-2">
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
      <div>
        <h1 className="text-3xl font-bold mb-2">Analysis Reports</h1>
        <p className="text-slate-400 text-sm">View historical system discovery reports</p>
      </div>

      {error && (
        <div className="p-4 bg-red-900/20 border border-red-800 rounded text-red-200 text-sm">
          {error}
        </div>
      )}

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
              className="p-4 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-slate-700 hover:bg-slate-900/80 cursor-pointer transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-slate-300 font-mono">{report.reportId}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {new Date(report.generatedAt).toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-300">
                    {(report.systems || []).length}
                  </div>
                  <p className="text-xs text-slate-400">systems found</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

