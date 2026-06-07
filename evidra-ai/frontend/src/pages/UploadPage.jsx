import React, { useState } from 'react';
import { analyzeDocuments } from '../services/api';

export default function UploadPage() {
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleUpload = async () => {
    setBusy(true);
    setError('');
    setResult(null);
    
    try {
      const report = await analyzeDocuments(files);
      setResult(report);
      setFiles([]);
    } catch (e) {
      setError(e?.response?.data?.error?.message || e.message || 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  const fileNames = files.map(f => f.name).join(', ');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Systems Discovery</h1>
        <p className="text-slate-400 text-sm">Upload documents to extract enterprise systems and integration points</p>
      </div>

      {/* Upload Section */}
      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-lg">
        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Select Documents
          </label>
          <input
            type="file"
            multiple
            onChange={(e) => setFiles(Array.from(e.target.files || []))}
            accept=".pdf,.txt,.md,.csv,.jpg,.jpeg,.png"
            className="block w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-3 file:rounded file:border-0 file:bg-slate-800 file:text-slate-200"
            disabled={busy}
          />
          <p className="mt-2 text-xs text-slate-400">
            Supported: PDF, TXT, Markdown, CSV, JPG, PNG (Max 25MB per file)
          </p>
        </div>

        {files.length > 0 && (
          <div className="mb-4 p-3 bg-slate-800/50 rounded border border-slate-700">
            <p className="text-sm text-slate-300">
              <strong>{files.length}</strong> file(s) selected: <span className="text-slate-400">{fileNames}</span>
            </p>
          </div>
        )}

        <button
          disabled={busy || files.length === 0}
          onClick={handleUpload}
          className="px-6 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {busy ? (
            <>
              <span className="inline-block animate-spin mr-2">⟳</span>
              Analyzing...
            </>
          ) : (
            'Upload & Analyze'
          )}
        </button>

        {error && (
          <div className="mt-4 p-4 bg-red-900/20 border border-red-800 rounded text-red-200 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-4">
          <div className="p-6 bg-green-900/20 border border-green-800 rounded">
            <h3 className="text-lg font-semibold text-green-200 mb-2">✓ Analysis Complete</h3>
            <p className="text-sm text-green-200/80">
              Report ID: <code className="text-xs bg-slate-800 px-2 py-1 rounded">{result.reportId}</code>
            </p>
            <p className="text-sm text-green-200/80 mt-1">
              Generated: {new Date(result.generatedAt).toLocaleString()}
            </p>
          </div>

          {result.systems.length > 0 ? (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-200">
                Discovered Systems ({result.systems.length})
              </h3>
              {result.systems.map((sys, idx) => (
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
                          Needs review
                        </div>
                      )}
                    </div>
                  </div>

                  {sys.authenticationMethod && (
                    <p className="text-xs text-slate-400 mb-2">
                      Auth: {sys.authenticationMethod}
                    </p>
                  )}

                  {sys.sourceEvidence && (
                    <div className="bg-slate-900/80 p-2 rounded text-xs text-slate-300 border-l-2 border-slate-600">
                      <p className="text-slate-400 mb-1 font-mono">Evidence:</p>
                      <p className="italic">"{sys.sourceEvidence.substring(0, 200)}{sys.sourceEvidence.length > 200 ? '...' : ''}"</p>
                    </div>
                  )}

                  {sys.confidenceReason && (
                    <p className="text-xs text-slate-400 mt-2">
                      Why: {sys.confidenceReason}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 bg-slate-800/40 border border-slate-700 rounded text-center">
              <p className="text-slate-400">
                No systems found in the provided documents. This may mean:
              </p>
              <ul className="text-slate-500 text-sm mt-2 space-y-1">
                <li>• The documents don't mention specific system names (Salesforce, NetSuite, etc.)</li>
                <li>• The content is primarily narrative without system references</li>
                <li>• The documents need to be more comprehensive</li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

