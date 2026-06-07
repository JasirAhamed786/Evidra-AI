import React from 'react';

export default function Card({
  className = '',
  children,
}) {
  return (
    <div
      className={`rounded-xl border border-slate-800 bg-slate-900/50 shadow-[0_0_0_1px_rgba(2,6,23,0.2)] ${className}`}
    >
      {children}
    </div>
  );
}

