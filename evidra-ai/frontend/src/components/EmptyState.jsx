import React from 'react';

export default function EmptyState({
  title = 'Nothing here yet',
  description = 'Try again later.',
  children,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 p-8 text-center">
      <div className="text-slate-200 font-semibold">{title}</div>
      <div className="mt-1 text-sm text-slate-400 max-w-md">{description}</div>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}

