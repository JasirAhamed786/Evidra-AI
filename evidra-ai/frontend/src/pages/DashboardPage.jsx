import React from 'react';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import { useNavigate } from 'react-router-dom';

const KPI = [
  { label: 'Systems Discovered', value: '—', sub: 'Evidence-backed inventory', icon: '⟡', accent: 'from-[#A855F7] to-[#6366F1]' },
  { label: 'Confidence Average', value: '—', sub: 'Scored with validation layer', icon: '∿', accent: 'from-[#6366F1] to-[#22D3EE]' },
  { label: 'Evidence Coverage', value: '—', sub: 'Citations extracted from docs', icon: '⟢', accent: 'from-[#22D3EE] to-[#10B981]' },
  { label: 'Needs Review', value: '—', sub: 'Human attention required', icon: '!', accent: 'from-[#F59E0B] to-[#EF4444]' },
];

function StatusPill({ label, value, tone = 'brand' }) {
  const toneMap = {
    brand: 'border-[#6366F1]/35 bg-[#6366F1]/10 text-[#E9D5FF]',
    cyan: 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#D5F5FF]',
    good: 'border-[#10B981]/35 bg-[#10B981]/10 text-[#BBF7D0]',
    warn: 'border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#FEF3C7]',
    bad: 'border-[#EF4444]/35 bg-[#EF4444]/10 text-[#FECACA]',
  };

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border ${toneMap[tone] || toneMap.brand}`}>
      <span className="h-2 w-2 rounded-full bg-[#6366F1] animate-pulse" />
      <div className="text-[11px] text-[#94A3B8]">{label}</div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-[#1F2937] bg-[#050816]/60">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.22),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_40%_90%,rgba(99,102,241,0.16),transparent_60%)]" />
        <div className="absolute inset-0 pointer-events-none opacity-50 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:44px_44px]" />

        <div className="relative p-7 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#6366F1]/35 bg-[#6366F1]/10 text-[#E9D5FF] text-xs">
                <span className="h-2 w-2 rounded-full bg-[#6366F1] animate-pulse" />
                Evidence-Driven Enterprise Discovery Agent
              </div>
              <h1 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
                Enterprise Discovery Intelligence
              </h1>
              <p className="mt-3 text-sm md:text-base text-[#94A3B8]">
                Automatically discover systems, applications, platforms, integrations, and operational dependencies hidden inside enterprise documents.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant="primary" onClick={() => navigate('/upload')}>
                  Upload documents
                </Button>
                <Button variant="secondary" onClick={() => navigate('/analysis')}>
                  View discovery pipeline
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-start lg:justify-end">
              <StatusPill label="Gemini Status" value="Connected" tone="brand" />
              <StatusPill label="Grok Status" value="Standby" tone="cyan" />
              <StatusPill label="System Health" value="Operational" tone="good" />
              <StatusPill label="Reports" value="Ready" tone="warn" />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {KPI.map((k) => (
              <div
                key={k.label}
                className="group rounded-3xl border border-[#1F2937] bg-[#030712]/40 p-5 transition-all hover:-translate-y-0.5 hover:border-[#6366F1]/35"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#94A3B8]">{k.label}</div>
                    <div className="mt-2 text-3xl font-semibold tracking-tight text-white">{k.value}</div>
                  </div>
                  <div
                    className="h-11 w-11 rounded-2xl border border-white/10 bg-gradient-to-br shadow-[0_0_24px_rgba(99,102,241,0.25)]"
                    style={{ backgroundImage: `linear-gradient(to bottom right, ${k.accent.split(' to ')[0].replace('from[', '').replace(']', '').replace('#', '#')}, ${k.accent.split(' to ')[1]})` }}
                  >
                    <div className="h-full w-full flex items-center justify-center text-white/90">{k.icon}</div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-xs text-[#94A3B8]">{k.sub}</div>
                  <div className="hidden sm:flex items-center gap-2 text-xs text-[#94A3B8]">
                    <span className="h-1.5 w-8 rounded-full bg-[#6366F1]/20 group-hover:bg-[#6366F1]/35 transition" />
                    <span>+—</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next action rail */}
      <Card className="p-6 rounded-3xl border-[#1F2937] bg-[#030712]/40">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-white">Next discovery step</div>
            <div className="mt-1 text-sm text-[#94A3B8]">
              Upload policies, procedures, vendor docs, and operational reports to generate evidence-backed enterprise inventory.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-xs text-[#94A3B8] border border-[#1F2937] bg-[#050816]/40 rounded-2xl px-3 py-2">
              Tip: include authentication diagrams, integration references, and process workflows.
            </div>
            <Button onClick={() => navigate('/upload')}>Start discovery</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}




