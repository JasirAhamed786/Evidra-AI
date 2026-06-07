import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function LogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    api
      .get('/logs')
      .then((r) => setLogs(r.data.logs || []))
      .catch(() => setLogs([]));
  }, []);

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Audit Logs</h1>
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-lg">
        <pre className="text-xs overflow-auto max-h-[70vh]">
          {JSON.stringify(logs, null, 2)}
        </pre>
      </div>
    </div>
  );
}

