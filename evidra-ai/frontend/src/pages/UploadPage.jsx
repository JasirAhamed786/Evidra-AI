import React, { useState } from 'react';
import { analyzeDocuments } from '../services/api';

const SUPPORTED_TYPES = ['pdf', 'txt', 'md', 'csv'];

export default function UploadPage() {
const [files, setFiles] = useState([]);
const [busy, setBusy] = useState(false);
const [result, setResult] = useState(null);
const [error, setError] = useState('');

const validateFiles = (selectedFiles) => {
const valid = [];
const invalid = [];


selectedFiles.forEach((file) => {
  const ext = file.name.split('.').pop()?.toLowerCase();

  if (SUPPORTED_TYPES.includes(ext)) {
    valid.push(file);
  } else {
    invalid.push(file.name);
  }
});

if (invalid.length > 0) {
  setError(
    `Unsupported files: ${invalid.join(
      ', '
    )}. Supported formats: PDF, TXT, MD, CSV`
  );
}

return valid;


};

const handleFileChange = (e) => {
setError('');
const selected = Array.from(e.target.files || []);
const validFiles = validateFiles(selected);
setFiles(validFiles);
};

const handleUpload = async () => {
try {
setBusy(true);
setError('');
setResult(null);


  const report = await analyzeDocuments(files);

  setResult(report);
  setFiles([]);
} catch (e) {
  setError(
    e?.response?.data?.error?.message ||
      e.message ||
      'Analysis failed'
  );
} finally {
  setBusy(false);
}


};

return ( <div className="space-y-8">


  <div>
    <h1 className="text-4xl font-bold text-white">
      Document Discovery
    </h1>

    <p className="text-slate-400 mt-2">
      Upload enterprise documents and generate an
      evidence-backed systems inventory.
    </p>
  </div>

  <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">

    <div className="border-2 border-dashed border-violet-500/20 rounded-3xl p-10 text-center">

      <div className="text-5xl mb-4">
        📄
      </div>

      <h3 className="text-xl font-semibold text-white">
        Upload Documents
      </h3>

      <p className="text-slate-400 mt-2">
        Supported formats: PDF, TXT, MD, CSV
      </p>

      <input
        type="file"
        multiple
        accept=".pdf,.txt,.md,.csv"
        onChange={handleFileChange}
        disabled={busy}
        className="mt-6 block w-full text-sm text-slate-300 file:mr-4 file:px-4 file:py-2 file:rounded-xl file:border-0 file:bg-violet-600 file:text-white"
      />

    </div>

    {files.length > 0 && (
      <div className="mt-6 p-5 rounded-2xl bg-slate-900/50 border border-white/10">

        <div className="text-white font-medium mb-3">
          Selected Files ({files.length})
        </div>

        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="text-sm text-slate-300"
            >
              • {file.name}
            </div>
          ))}
        </div>

      </div>
    )}

    {error && (
      <div className="mt-6 p-4 rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300">
        {error}
      </div>
    )}

    <button
      disabled={busy || files.length === 0}
      onClick={handleUpload}
      className="mt-6 px-8 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-medium disabled:opacity-50"
    >
      {busy ? 'Analyzing Documents...' : 'Start Discovery'}
    </button>

  </div>

  {result && (
    <div className="space-y-6">

      <div className="p-6 rounded-3xl border border-emerald-500/20 bg-emerald-500/10">

        <h3 className="text-xl font-semibold text-emerald-300">
          Discovery Completed
        </h3>

        <p className="mt-2 text-slate-300">
          Systems Found: {result.systems.length}
        </p>

        <p className="text-slate-400 text-sm mt-1">
          Generated: {new Date(result.generatedAt).toLocaleString()}
        </p>

      </div>

      {result.systems.length > 0 ? (
        <div>

          <h2 className="text-2xl font-semibold text-white mb-4">
            Discovered Systems
          </h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

            {result.systems.map((sys, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5"
              >

                <div className="flex items-center justify-between">

                  <h3 className="text-lg font-semibold text-white">
                    {sys.name}
                  </h3>

                  <span className="px-3 py-1 rounded-full text-xs bg-violet-500/15 text-violet-300">
                    {sys.confidence}%
                  </span>

                </div>

                <div className="mt-3 text-sm text-slate-400">
                  {sys.category || 'Unknown Category'}
                </div>

                {sys.authenticationMethod && (
                  <div className="mt-3 text-sm text-slate-300">
                    Auth: {sys.authenticationMethod}
                  </div>
                )}

                {sys.sourceEvidence && (
                  <div className="mt-4 p-3 rounded-xl bg-slate-900/60 border border-white/5">

                    <div className="text-xs text-slate-500 mb-2">
                      Evidence
                    </div>

                    <div className="text-sm text-slate-300">
                      {sys.sourceEvidence.slice(0, 180)}
                    </div>

                  </div>
                )}

              </div>
            ))}

          </div>

        </div>
      ) : (
        <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/10 p-6">

          <h3 className="text-yellow-300 font-semibold">
            No Systems Detected
          </h3>

          <p className="text-slate-400 mt-2">
            The uploaded documents do not contain
            recognizable enterprise system references.
          </p>

        </div>
      )}

    </div>
  )}
</div>


);}


