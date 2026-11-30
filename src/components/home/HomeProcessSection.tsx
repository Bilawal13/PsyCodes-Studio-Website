import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Layers, Code2, Rocket, Activity, CheckCircle2, ArrowRight } from 'lucide-react';

interface Stage {
  number: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  deliverables: string[];
  icon: React.ReactNode;
  gradientBg: string;
  borderColor: string;
  borderHover: string;
  shadow: string;
  shadowHover: string;
  aura: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  numberRing: string;
  numberText: string;
  tagBg: string;
  tagText: string;
}

const STAGES: Stage[] = [
  {
    number: '01',
    name: 'Discover',
    tagline: 'Feasibility & Specs',
    category: 'Scope & Architecture',
    description: 'Audit architectural constraints, define technical specifications, and establish deterministic milestone blueprints.',
    deliverables: ['Technical RFC', 'Data Schemas', 'Milestone Spec'],
    icon: <Compass className="w-4 h-4 text-cyan-300" />,
    gradientBg: 'bg-gradient-to-br from-cyan-950/45 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-cyan-500/30',
    borderHover: 'group-hover:border-cyan-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_20px_rgba(34,211,238,0.1)]',
    shadowHover: 'group-hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(34,211,238,0.25)]',
    aura: 'bg-cyan-400/15 group-hover:bg-cyan-400/25',
    badgeBg: 'bg-cyan-950/70',
    badgeBorder: 'border-cyan-500/30',
    badgeText: 'text-cyan-300',
    numberRing: 'border-cyan-400/40 bg-cyan-950/90 shadow-[0_0_12px_rgba(34,211,238,0.4)]',
    numberText: 'text-cyan-300',
    tagBg: 'bg-cyan-950/60 border-cyan-500/25',
    tagText: 'text-cyan-300/90',
  },
  {
    number: '02',
    name: 'Design',
    tagline: 'Tokens & Prototype',
    category: 'UI & System Design',
    description: 'Architect token hierarchies, responsive component libraries, and ergonomic prototype flows with locked 60FPS gestures.',
    deliverables: ['Design System', 'Spatial Flows', 'Interactive State'],
    icon: <Layers className="w-4 h-4 text-sky-300" />,
    gradientBg: 'bg-gradient-to-br from-sky-950/45 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-sky-500/30',
    borderHover: 'group-hover:border-sky-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_20px_rgba(56,189,248,0.1)]',
    shadowHover: 'group-hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(56,189,248,0.25)]',
    aura: 'bg-sky-400/15 group-hover:bg-sky-400/25',
    badgeBg: 'bg-sky-950/70',
    badgeBorder: 'border-sky-500/30',
    badgeText: 'text-sky-300',
    numberRing: 'border-sky-400/40 bg-sky-950/90 shadow-[0_0_12px_rgba(56,189,248,0.4)]',
    numberText: 'text-sky-300',
    tagBg: 'bg-sky-950/60 border-sky-500/25',
    tagText: 'text-sky-300/90',
  },
  {
    number: '03',
    name: 'Develop',
    tagline: 'Core Engineering',
    category: 'Engine & Core Code',
    description: 'Implement type-safe engines, real-time sync, and distributed APIs backed by automated test suites and CI pipelines.',
    deliverables: ['Type-Safe Core', 'Automated CI/CD', 'API Contracts'],
    icon: <Code2 className="w-4 h-4 text-purple-300" />,
    gradientBg: 'bg-gradient-to-br from-purple-950/45 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-purple-500/30',
    borderHover: 'group-hover:border-purple-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_20px_rgba(168,85,247,0.1)]',
    shadowHover: 'group-hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(168,85,247,0.25)]',
    aura: 'bg-purple-500/15 group-hover:bg-purple-500/25',
    badgeBg: 'bg-purple-950/70',
    badgeBorder: 'border-purple-500/30',
    badgeText: 'text-purple-300',
    numberRing: 'border-purple-400/40 bg-purple-950/90 shadow-[0_0_12px_rgba(168,85,247,0.4)]',
    numberText: 'text-purple-300',
    tagBg: 'bg-purple-950/60 border-purple-500/25',
    tagText: 'text-purple-300/90',
  },
  {
    number: '04',
    name: 'Deploy',
    tagline: 'Zero-Downtime Mesh',
    category: 'Rollout & Verification',
    description: 'Execute multi-region container orchestration, SSL/TLS edge audits, and zero-downtime production rollouts.',
    deliverables: ['Multi-Region Grid', 'Zero-Downtime', 'TLS Security'],
    icon: <Rocket className="w-4 h-4 text-emerald-300" />,
    gradientBg: 'bg-gradient-to-br from-emerald-950/45 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-emerald-500/30',
    borderHover: 'group-hover:border-emerald-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_20px_rgba(16,185,129,0.1)]',
    shadowHover: 'group-hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(16,185,129,0.25)]',
    aura: 'bg-emerald-400/15 group-hover:bg-emerald-400/25',
    badgeBg: 'bg-emerald-950/70',
    badgeBorder: 'border-emerald-500/30',
    badgeText: 'text-emerald-300',
    numberRing: 'border-emerald-400/40 bg-emerald-950/90 shadow-[0_0_12px_rgba(16,185,129,0.4)]',
    numberText: 'text-emerald-300',
    tagBg: 'bg-emerald-950/60 border-emerald-500/25',
    tagText: 'text-emerald-300/90',
  },
  {
    number: '05',
    name: 'Evolve',
    tagline: 'Telemetry & Scale',
    category: 'Telemetry & Scale',
    description: 'Maintain continuous telemetry streams, resolve latency bottlenecks, and scale infrastructure as your volume surges.',
    deliverables: ['Prometheus Logs', 'Latency Tuning', 'Growth Sprints'],
    icon: <Activity className="w-4 h-4 text-[#D2FF3A]" />,
    gradientBg: 'bg-gradient-to-br from-lime-950/45 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-lime-500/30',
    borderHover: 'group-hover:border-lime-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_20px_rgba(210,255,58,0.1)]',
    shadowHover: 'group-hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(210,255,58,0.25)]',
    aura: 'bg-lime-400/15 group-hover:bg-lime-400/25',
    badgeBg: 'bg-lime-950/70',
    badgeBorder: 'border-lime-500/30',
    badgeText: 'text-lime-300',
    numberRing: 'border-lime-400/40 bg-lime-950/90 shadow-[0_0_12px_rgba(210,255,58,0.4)]',
    numberText: 'text-[#D2FF3A]',
    tagBg: 'bg-lime-950/60 border-lime-500/25',
    tagText: 'text-lime-300/90',
  },
];

export const HomeProcessSection: React.FC = () => {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#090A0C] border-b border-surface-border-subtle text-left overflow-hidden" id="process">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-cyan-500/5 blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[300px] bg-purple-600/5 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col items-center text-center gap-4 mb-14 sm:mb-18 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
            Five-stage delivery framework.
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl font-normal">
            A transparent, iterative execution model designed to eliminate technical uncertainty and guarantee rapid, deterministic releases.
          </p>
        </div>

        {/* ================= PIPELINE TRACK WITH TRAVELING ENERGY BEAM ================= */}
        <div className="relative mb-6 hidden lg:block">
          {/* Static Track Guide */}
          <div className="absolute top-1/2 left-6 right-6 h-[2px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-lime-500/20 -translate-y-1/2" />
          
          {/* Traveling Animated Pulse Beam */}
          <div className="absolute top-1/2 left-6 right-6 h-[2px] -translate-y-1/2 overflow-hidden pointer-events-none">
            <motion.div
              className="h-full w-48 bg-gradient-to-r from-transparent via-cyan-400 via-purple-400 to-transparent blur-[1px]"
              animate={{ x: ['-100%', '800%'] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'linear' }}
            />
          </div>

          {/* Stepper Node Points Across the Grid */}
          <div className="relative z-10 grid grid-cols-5 gap-5">
            {STAGES.map((stage, idx) => (
              <div key={stage.number} className="flex items-center justify-center">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#090A0C] border border-white/10 text-[10px] font-mono text-slate-400">
                  <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-cyan-400' : idx === 1 ? 'bg-sky-400' : idx === 2 ? 'bg-purple-400' : idx === 3 ? 'bg-emerald-400' : 'bg-[#D2FF3A]'} animate-pulse`} />
                  <span>PHASE {stage.number}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= 5 LIQUID GLASS PIPELINE STAGE CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
          {STAGES.map((stage) => (
            <div
              key={stage.number}
              className={`p-6 sm:p-7 rounded-2xl liquid-glass-card ${stage.gradientBg} border ${stage.borderColor} ${stage.borderHover} ${stage.shadow} ${stage.shadowHover} group flex flex-col justify-between transition-all duration-300 relative overflow-hidden hover:-translate-y-1.5 cursor-default`}
            >
              <div className="liquid-glass-sheen" />
              <div className="liquid-glass-lip" />

              {/* Ambient Corner Aura */}
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full ${stage.aura} blur-2xl pointer-events-none transition-all duration-300`} />

              {/* Card Top: Number Ring + Stage Icon */}
              <div className="relative z-10 mb-5">
                <div className="flex items-center justify-between mb-4">
                  {/* Glowing Stage Number Pill */}
                  <div className={`w-9 h-9 rounded-xl border ${stage.numberRing} font-mono text-xs font-bold ${stage.numberText} flex items-center justify-center tracking-tight transition-transform duration-300 group-hover:scale-110`}>
                    {stage.number}
                  </div>

                  {/* Icon Box */}
                  <div className={`w-8 h-8 rounded-lg border ${stage.badgeBorder} ${stage.badgeBg} flex items-center justify-center shadow-sm`}>
                    {stage.icon}
                  </div>
                </div>

                {/* Category & Title */}
                <div className="text-[10px] font-mono tracking-wider uppercase text-text-subtle mb-1">
                  {stage.category}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-white transition-colors">
                  {stage.name}
                </h3>
                <div className={`text-xs font-mono font-medium ${stage.badgeText} mt-0.5`}>
                  {stage.tagline}
                </div>

                {/* Narrative Description */}
                <p className="text-xs text-slate-300 mt-3 leading-relaxed font-normal">
                  {stage.description}
                </p>
              </div>

              {/* Card Bottom: Deliverables Micro-HUD */}
              <div className="relative z-10 pt-4 border-t border-white/10 mt-auto">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2 font-medium">
                  Deliverables
                </div>
                <div className="flex flex-col gap-1.5">
                  {stage.deliverables.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className={`px-2 py-1 rounded-md border ${stage.tagBg} ${stage.tagText} text-[10px] font-mono flex items-center gap-1.5 transition-colors`}
                    >
                      <span className="w-1 h-1 rounded-full bg-current opacity-70" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= METHODOLOGY BOTTOM SLA CALLOUT ================= */}
        <div className="mt-12 sm:mt-14 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-lime-950/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Deterministic Delivery SLA
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                Every sprint includes automated regression suites, staging previews, and transparent code reviews.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 font-semibold shrink-0">
            <span>Production-Grade Guarantee</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeProcessSection;
