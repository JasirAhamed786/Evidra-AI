import React from 'react';

export default function Badge({ tone = 'neutral', children }) {
  const className =
    tone === 'good'
      ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30'
      : tone === 'warn'
        ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
        : tone === 'bad'
          ? 'bg-rose-500/15 text-rose-200 border border-rose-500/30'
          : 'bg-slate-800 text-slate-200 border border-slate-700';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs ${className}`}>
      {children}
    </span>
  );
}

