import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    systems: 0,
    confidence: 0,
    review: 0,
    reports: 0,
    loading: true,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
  try {
    const res = await axios.get('http://localhost:4000/api/report');

    const reports = res.data?.reports || [];

    let totalSystems = 0;
    let totalConfidence = 0;
    let confidenceCount = 0;
    let reviewCount = 0;

    reports.forEach((report) => {
      const systems = report.systems || [];

      totalSystems += systems.length;

      systems.forEach((system) => {
        totalConfidence += system.confidence || 0;
        confidenceCount++;

        if (system.needsReview) {
          reviewCount++;
        }
      });
    });

    const avgConfidence =
      confidenceCount > 0
        ? Math.round(totalConfidence / confidenceCount)
        : 0;

    setStats({
      systems: totalSystems,
      confidence: avgConfidence,
      review: reviewCount,
      reports: reports.length,
      loading: false,
    });
  } catch (err) {
    console.error(err);

    setStats((prev) => ({
      ...prev,
      loading: false,
    }));
  }
};
  const cards = [
  {
    title: 'Systems Discovered',
    value: stats.loading ? '...' : stats.systems,
    subtitle: 'Enterprise applications identified',
    icon: '🖥️',
  },
  {
    title: 'Average Confidence',
    value: stats.loading ? '...' : `${stats.confidence}%`,
    subtitle: 'Evidence-backed extraction quality',
    icon: '🎯',
  },
  {
    title: 'Needs Review',
    value: stats.loading ? '...' : stats.review,
    subtitle: 'Low-confidence findings',
    icon: '⚠️',
  },
  {
    title: 'Reports Generated',
    value: stats.loading ? '...' : stats.reports,
    subtitle: 'Discovery reports available',
    icon: '📄',
  },
];

  return (
    <div className="space-y-8">
      {/* Hero Section */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-violet-900/30 via-indigo-900/20 to-cyan-900/20 backdrop-blur-xl p-10">

        <div className="max-w-3xl">
          <div className="inline-flex px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-sm">
            Enterprise Discovery Agent
          </div>

          <h1 className="mt-5 text-5xl font-bold text-white">
            Evidra AI
          </h1>

          <p className="mt-4 text-lg text-slate-300">
            Discover enterprise systems, applications,
            integrations and operational dependencies
            hidden inside business documents.
          </p>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => navigate('/upload')}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-medium hover:scale-105 transition"
            >
              Start Discovery
            </button>

            <button
              onClick={() => navigate('/reports')}
              className="px-6 py-3 rounded-2xl border border-white/10 text-white hover:bg-white/5 transition"
            >
              View Reports
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 hover:border-violet-500/30 transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-sm">
                  {card.title}
                </p>

                <h2 className="text-5xl font-bold text-white mt-4">
                  {stats.loading ? '...' : card.value}
                </h2>

                <p className="text-slate-500 mt-3">
                  {card.subtitle}
                </p>
              </div>

              <div className="text-4xl">
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Platform Status */}

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">

        <h2 className="text-2xl font-semibold text-white mb-6">
          Platform Status
        </h2>

        <div className="grid md:grid-cols-3 gap-5">

          <div className="rounded-2xl p-5 bg-emerald-500/10 border border-emerald-500/20">
            <div className="text-emerald-300 font-medium">
              Discovery Engine
            </div>

            <div className="mt-2 text-emerald-400">
              Operational
            </div>
          </div>

          <div className="rounded-2xl p-5 bg-cyan-500/10 border border-cyan-500/20">
            <div className="text-cyan-300 font-medium">
              Evidence Validation
            </div>

            <div className="mt-2 text-cyan-400">
              Active
            </div>
          </div>

          <div className="rounded-2xl p-5 bg-violet-500/10 border border-violet-500/20">
            <div className="text-violet-300 font-medium">
              Report Generation
            </div>

            <div className="mt-2 text-violet-400">
              Ready
            </div>
          </div>

        </div>
      </div>

      {/* Challenge Overview */}

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">

        <h2 className="text-2xl font-semibold text-white mb-6">
          What This Agent Does
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <h3 className="text-white font-medium">
              Level 1 — Systems Discovery
            </h3>

            <p className="text-slate-400 mt-2">
              Extract enterprise systems from PDFs,
              TXT, Markdown and CSV documents with
              confidence scoring and evidence tracking.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium">
              Evidence-Driven Validation
            </h3>

            <p className="text-slate-400 mt-2">
              Every discovered system must be backed
              by source evidence to prevent
              hallucinations.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}