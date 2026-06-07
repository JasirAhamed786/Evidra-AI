import React from 'react';

export default function Button({
  variant = 'primary',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50';

  const variants = {
    primary:
      'bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 shadow-sm',
    secondary:
      'bg-slate-800 text-slate-100 hover:bg-slate-700 active:bg-slate-600 border border-slate-700',
    ghost:
      'bg-transparent text-slate-100 hover:bg-slate-800/60 active:bg-slate-800 border border-transparent',
    danger:
      'bg-rose-500/15 text-rose-200 hover:bg-rose-500/25 active:bg-rose-500/30 border border-rose-500/30',
  };

  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props} />
  );
}

