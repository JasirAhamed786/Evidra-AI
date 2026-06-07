import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const nav = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/upload', label: 'Discovery' },
  { to: '/analysis', label: 'Results' },
  { to: '/reports', label: 'Reports' },
];

function getRouteLabel(pathname) {
  if (pathname.startsWith('/dashboard')) return 'Overview';
  if (pathname.startsWith('/upload')) return '';
  if (pathname.startsWith('/analysis')) return '';
  if (pathname.startsWith('/reports')) return '';
  return 'Evidra AI';
}

export default function Layout({ children }) {
  const location = useLocation();
  const routeLabel = getRouteLabel(location.pathname);

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-x-hidden">
      
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-64 left-1/3 w-[56rem] h-[56rem] -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute top-[20%] right-[5%] w-[42rem] h-[42rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-[20%] w-[40rem] h-[40rem] rounded-full bg-fuchsia-500/10 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.18),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.15),transparent_55%),radial-gradient(circle_at_50%_90%,rgba(236,72,153,0.12),transparent_60%)]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#050816]/70 border-b border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* Brand */}
            <div className="flex items-center gap-4">

              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <span className="font-bold text-white">E</span>
              </div>

              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-violet-300 via-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                  Evidra AI
                </h1>

                <p className="text-xs text-slate-400">
                  Enterprise Systems Discovery Platform
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-xl text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-white/10 text-white border border-white/10'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Route Title */}
          <div className="mt-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                
              </p>

              <h2 className="text-2xl font-bold text-white mt-1">
                {routeLabel}
              </h2>
            </div>

            <div className="hidden md:flex items-center gap-3">
  <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300">
    Systems Intelligence Platform
  </div>
</div>
          </div>

        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        <div className="max-w-[1600px] mx-auto px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}