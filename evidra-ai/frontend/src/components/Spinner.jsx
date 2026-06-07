import React from 'react';

export default function Spinner({ size = 18, className = '' }) {
  return (
    <span
      aria-label="Loading"
      className={`inline-flex items-center justify-center rounded-full border-2 border-slate-700 border-t-brand-400 animate-spin ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

