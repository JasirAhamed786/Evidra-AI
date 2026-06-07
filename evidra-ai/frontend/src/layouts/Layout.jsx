import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const nav = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/upload', label: 'Upload Documents' },
  { to: '/analysis', label: 'Analysis Results' },
  { to: '/reports', label: 'Report History' },
  { to: '/logs', label: 'Audit Logs' },
];


function getRouteLabel(pathname) {
  if (pathname.startsWith('/dashboard')) return 'Mission Control';
  if (pathname.startsWith('/upload')) return 'Discovery Workspace';
  if (pathname.startsWith('/analysis')) return 'Evidence Analysis';
  if (pathname.startsWith('/reports')) return 'Report Center';
  if (pathname.startsWith('/logs')) return 'Audit Trail';
  return 'Evidra AI';
}




export default function Layout({ children }) {
  const location = useLocation();
  const routeLabel = getRouteLabel(location.pathname);

  return (
    <div className="min-h-screen bg-[#050816] text-[#F9FAFB] overflow-x-hidden">

      {/* Gradient mesh + glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-64 left-1/3 w-[56rem] h-[56rem] -translate-x-1/2 rounded-full bg-[#A855F7]/20 blur-3xl" />
        <div className="absolute -top-32 left-1/4 w-[42rem] h-[42rem] -translate-x-1/2 rounded-full bg-[#22D3EE]/10 blur-2xl" />
        <div className="absolute top-[30%] right-[10%] w-[40rem] h-[40rem] rounded-full bg-[#6366F1]/15 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.22),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_40%_90%,rgba(99,102,241,0.16),transparent_60%)]" />
        {/* subtle noise */}
        <div className="absolute inset-0 opacity-[0.06] bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22%3E%3Cfilter id=%22n%22 x=%220%22 y=%220%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22160%22 height=%22160%22 filter=%22url(%23n)%22 opacity=%220.5%22/%3E%3C/svg%3E')]" />
      </div>

      <header className="sticky top-0 z-20 bg-[#050816]/60 backdrop-blur border-b border-[#1F2937]">
        <div className="px-5 md:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-2xl bg-[#A855F7]/15 border border-[#A855F7]/30 flex items-center justify-center shadow-sm">
              <span className="text-[#C4B5FD] font-bold">E</span>
            </div>
            <div className="min-w-0">
              <div className="text-lg font-semibold text-white truncate">EVIDRA AI</div>
              <div className="text-xs text-[#94A3B8] truncate">Evidence-Driven Enterprise Discovery Agent</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/' ? true : undefined}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl text-sm border transition-all ${
                    isActive
                      ? 'border-[#6366F1]/40 bg-[#6366F1]/15 text-white'
                      : 'border-transparent text-[#C7D2FE]/90 hover:border-[#334155] hover:bg-[#0F172A]/50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-2 text-xs text-[#94A3B8]">
              <span className="px-2.5 py-1 rounded-lg border border-[#1F2937] bg-[#0B1222]/40">Current Agent</span>
              <span className="px-2.5 py-1 rounded-lg border border-[#A855F7]/35 bg-[#A855F7]/10 text-[#D8B4FE] font-medium">Connected</span>
              <span className="px-2.5 py-1 rounded-lg border border-[#1F2937] bg-[#0B1222]/40 inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" />
                System Health: Live
              </span>
            </div>
          </div>
        </div>

        <div className="px-5 md:px-6 pb-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs text-[#94A3B8]">Mission Control</div>
              <div className="text-lg font-semibold text-white">{routeLabel}</div>
            </div>
            <div className="flex items-center gap-2">
              {/* lightweight provider chips */}
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-[#6366F1]/35 bg-[#6366F1]/10 text-[#E9D5FF] text-xs">
                <span className="h-2 w-2 rounded-full bg-[#6366F1] animate-pulse" /> Agent: Ready
              </span>
              <span className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#D5F5FF] text-xs">
                <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" /> Assist: Standing by
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative p-5 md:p-6">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}




