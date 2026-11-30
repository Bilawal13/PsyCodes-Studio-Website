import React, { useState } from 'react';
import { Globe2, ShieldCheck, Zap, Cpu } from 'lucide-react';

interface Hub {
  name: string;
  role: string;
  coords: string;
  ping: string;
  x: number;
  y: number;
  highlight?: boolean;
}

const GLOBAL_HUBS: Hub[] = [
  { name: 'Montana, USA', role: 'Strategic Delivery Hub', coords: '46.8797° N, 110.3626° W', ping: '28ms', x: 21, y: 34 },
  { name: 'London, UK', role: 'EMEA Partner Gateway', coords: '51.5072° N, 0.1276° W', ping: '38ms', x: 47, y: 28 },
  { name: 'Karachi, PK', role: 'Core Engineering Studio & Lab', coords: '24.8607° N, 67.0011° E', ping: '12ms', x: 67, y: 46, highlight: true },
  { name: 'Dubai, UAE', role: 'MENA Enterprise Gateway', coords: '25.2048° N, 55.2708° E', ping: '24ms', x: 61, y: 42 },
  { name: 'Singapore / Tokyo', role: 'APAC Acceleration Node', coords: '1.3521° N, 103.8198° E', ping: '42ms', x: 79, y: 56 },
];

const METRICS = [
  {
    value: '85+',
    label: 'Global Clients',
    sub: 'From seed disruptors to enterprise platforms',
    icon: <Globe2 className="w-4 h-4 text-cyan-300" />,
    gradientBg: 'bg-gradient-to-br from-cyan-950/50 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-cyan-500/35 hover:border-cyan-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_25px_rgba(34,211,238,0.12)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(34,211,238,0.25)]',
    aura: 'bg-cyan-400/20 group-hover:bg-cyan-400/30',
    iconBox: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300',
    numberGradient: 'from-white via-cyan-100 to-cyan-300',
    subtextColor: 'text-cyan-200/70',
    labelColor: 'text-cyan-300',
  },
  {
    value: '12+',
    label: 'Countries Active',
    sub: 'US, EMEA, MENA & APAC deployments',
    icon: <ShieldCheck className="w-4 h-4 text-emerald-300" />,
    gradientBg: 'bg-gradient-to-br from-emerald-950/50 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-emerald-500/35 hover:border-emerald-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_25px_rgba(16,185,129,0.12)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(16,185,129,0.25)]',
    aura: 'bg-emerald-400/20 group-hover:bg-emerald-400/30',
    iconBox: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
    numberGradient: 'from-white via-emerald-100 to-emerald-300',
    subtextColor: 'text-emerald-200/70',
    labelColor: 'text-emerald-300',
  },
  {
    value: '40M+',
    label: 'Processed Operations',
    sub: 'Sub-second real-time event throughput',
    icon: <Zap className="w-4 h-4 text-purple-300" />,
    gradientBg: 'bg-gradient-to-br from-purple-950/50 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-purple-500/35 hover:border-purple-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_25px_rgba(168,85,247,0.12)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(168,85,247,0.25)]',
    aura: 'bg-purple-500/20 group-hover:bg-purple-500/30',
    iconBox: 'bg-purple-500/15 border-purple-400/30 text-purple-300',
    numberGradient: 'from-white via-purple-100 to-purple-300',
    subtextColor: 'text-purple-200/70',
    labelColor: 'text-purple-300',
  },
  {
    value: '99.99%',
    label: 'Uptime Standard',
    sub: 'Zero-downtime distributed cloud clusters',
    icon: <Cpu className="w-4 h-4 text-lime-300" />,
    gradientBg: 'bg-gradient-to-br from-lime-950/50 via-[#0e131d]/85 to-[#090A0C]',
    borderColor: 'border-lime-500/35 hover:border-lime-400/80',
    shadow: 'shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_25px_rgba(210,255,58,0.12)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_35px_rgba(210,255,58,0.25)]',
    aura: 'bg-lime-400/20 group-hover:bg-lime-400/30',
    iconBox: 'bg-lime-500/15 border-lime-400/30 text-lime-300',
    numberGradient: 'from-white via-lime-100 to-[#D2FF3A]',
    subtextColor: 'text-lime-200/70',
    labelColor: 'text-lime-300',
  },
];

/**
 * HomeImpactSection - Section 5: PROVEN IMPACT & GLOBAL SCALE
 * Redesigned into a simple, high-impact cyber-luxe telemetry console with unique gradient colors for each glass card.
 */
export const HomeImpactSection: React.FC = () => {
  const [activeHubIndex, setActiveHubIndex] = useState(2); // Default to Karachi Core Lab

  const currentHub = GLOBAL_HUBS[activeHubIndex];

  return (
    <section className="relative w-full py-20 sm:py-24 bg-[#090A0C] border-b border-surface-border-subtle overflow-hidden text-left" id="impact">
      {/* Background Radial Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-cyan-500/10 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[350px] bg-purple-600/10 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-14 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
            Global scale. Resilient track record.
          </h2>

          <p className="font-sans text-base sm:text-lg text-slate-400 leading-relaxed font-normal max-w-2xl">
            Empowering visionary founders and scaling enterprises with robust digital architectures that withstand heavy real-world traffic with deterministic reliability.
          </p>
        </div>

        {/* ================= 4 DISTINCT GRADIENT LIQUID GLASS METRIC TILES ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {METRICS.map((m, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-7 rounded-2xl liquid-glass-card ${m.gradientBg} border ${m.borderColor} ${m.shadow} group flex flex-col justify-between transition-all duration-300 relative overflow-hidden`}
            >
              <div className="liquid-glass-sheen" />
              <div className="liquid-glass-lip" />

              {/* Ambient Glow Aura */}
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full ${m.aura} blur-2xl pointer-events-none transition-all duration-300`} />

              <div className="relative z-10 flex items-center justify-between mb-4">
                <span className={`text-[11px] font-mono font-semibold tracking-wider uppercase ${m.labelColor}`}>
                  {m.label}
                </span>
                <div className={`w-8 h-8 rounded-lg border ${m.iconBox} flex items-center justify-center shadow-sm`}>
                  {m.icon}
                </div>
              </div>

              <div className="relative z-10">
                <div className={`font-display text-4xl sm:text-5xl font-bold bg-gradient-to-br ${m.numberGradient} bg-clip-text text-transparent tracking-tight`}>
                  {m.value}
                </div>
                <p className={`text-xs font-mono mt-2 leading-relaxed ${m.subtextColor}`}>
                  {m.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ================= UNIFIED GLOBAL TELEMETRY WORLD CONSOLE ================= */}
        <div className="rounded-3xl bg-gradient-to-b from-[#0e131d]/95 via-[#0e131d]/90 to-[#090A0C] border border-cyan-500/30 hover:border-cyan-400/50 p-6 sm:p-8 lg:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.8),0_0_50px_rgba(34,211,238,0.12)] relative overflow-hidden group">
          <div className="liquid-glass-sheen" />
          <div className="liquid-glass-lip" />

          {/* Ambient Corner Auras */}
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-cyan-500/15 blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-purple-600/15 blur-[90px] pointer-events-none" />

          {/* Subtle Cyber Grid Lines Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />

          {/* Console Top Bar */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-surface-border">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <div>
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-emerald-400 block">
                  LIVE DEPLOYMENT MESH // TELEMETRY NETWORK
                </span>
                <span className="text-white text-sm font-semibold mt-0.5 block">
                  Multi-Region Production Infrastructure
                </span>
              </div>
            </div>

            {/* Quick Hub Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {GLOBAL_HUBS.map((hub, idx) => {
                const isActive = activeHubIndex === idx;
                return (
                  <button
                    key={hub.name}
                    onClick={() => setActiveHubIndex(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                        : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-cyan-400' : 'bg-slate-500'}`} />
                    <span>{hub.name.split(',')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stylized Vector World Map Container */}
          <div className="relative z-10 w-full h-[260px] sm:h-[320px] md:h-[360px] rounded-2xl bg-[#090C12] border border-white/5 overflow-hidden flex items-center justify-center p-4">
            {/* World Vector Outline */}
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full opacity-45 select-none pointer-events-none"
              fill="none"
              stroke="#334155"
              strokeWidth="1.2"
            >
              {/* Continents */}
              <path d="M 120 100 Q 180 80, 240 100 T 320 160 T 260 260 T 180 200 Z" fill="#131B2A" />
              <path d="M 280 280 Q 340 320, 320 420 T 260 460 T 240 340 Z" fill="#131B2A" />
              <path d="M 460 100 Q 520 90, 560 140 T 500 200 T 440 140 Z" fill="#131B2A" />
              <path d="M 480 210 Q 560 220, 560 340 T 480 400 T 440 280 Z" fill="#131B2A" />
              <path d="M 580 90 Q 740 80, 840 160 T 800 300 T 640 240 Z" fill="#131B2A" />
              <path d="M 760 340 Q 840 330, 860 400 T 780 420 Z" fill="#131B2A" />

              {/* Connecting Telemetry Arcs */}
              <path
                d="M 210 170 Q 340 90, 470 140"
                stroke="rgba(34, 211, 238, 0.45)"
                strokeDasharray="4,4"
                strokeWidth="1.5"
              />
              <path
                d="M 470 140 Q 560 130, 670 230"
                stroke="rgba(34, 211, 238, 0.55)"
                strokeDasharray="4,4"
                strokeWidth="1.5"
              />
              <path
                d="M 610 210 Q 640 215, 670 230"
                stroke="rgba(34, 211, 238, 0.7)"
                strokeWidth="2"
              />
              <path
                d="M 670 230 Q 730 240, 790 280"
                stroke="rgba(34, 211, 238, 0.45)"
                strokeDasharray="4,4"
                strokeWidth="1.5"
              />
            </svg>

            {/* Interactive Glowing Hub Pins */}
            {GLOBAL_HUBS.map((hub, idx) => {
              const isSelected = activeHubIndex === idx;
              return (
                <button
                  key={hub.name}
                  onClick={() => setActiveHubIndex(idx)}
                  style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin focus:outline-none z-20 cursor-pointer"
                  title={`${hub.name} (${hub.role})`}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Radar Pulse Wave */}
                    <span
                      className={`absolute w-8 h-8 rounded-full ${
                        isSelected ? 'bg-cyan-400/40 animate-ping' : 'bg-cyan-500/20 group-hover/pin:animate-ping'
                      }`}
                    />
                    {/* Outer Ring */}
                    <span
                      className={`w-4 h-4 rounded-full border-2 transition-transform duration-200 flex items-center justify-center ${
                        isSelected
                          ? 'border-cyan-300 bg-cyan-400 scale-125 shadow-[0_0_15px_rgba(34,211,238,0.9)]'
                          : 'border-cyan-400/80 bg-slate-950 group-hover/pin:scale-110'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-slate-950' : 'bg-cyan-300'}`} />
                    </span>

                    {/* Popover Card */}
                    <div
                      className={`absolute bottom-6 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-xl bg-slate-950/95 border border-cyan-500/40 shadow-2xl backdrop-blur-md pointer-events-none transition-all duration-200 whitespace-nowrap z-30 ${
                        isSelected
                          ? 'opacity-100 translate-y-0 scale-100'
                          : 'opacity-0 translate-y-1 scale-95 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-hover/pin:scale-100'
                      }`}
                    >
                      <div className="text-[11px] font-mono font-bold text-white flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        {hub.name}
                      </div>
                      <div className="text-[10px] font-mono text-cyan-300">{hub.role} · {hub.ping}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Node Telemetry Readout Strip */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-surface-border text-xs font-mono">
            <div>
              <span className="text-text-subtle block uppercase text-[10px]">SELECTED ACTIVE HUB</span>
              <span className="text-white font-semibold text-sm mt-0.5 block">{currentHub.name}</span>
            </div>
            <div>
              <span className="text-text-subtle block uppercase text-[10px]">OPERATIONAL ROLE</span>
              <span className="text-cyan-300 font-medium text-xs mt-0.5 block">{currentHub.role}</span>
            </div>
            <div>
              <span className="text-text-subtle block uppercase text-[10px]">COORDINATES</span>
              <span className="text-slate-300 text-xs mt-0.5 block">{currentHub.coords}</span>
            </div>
            <div>
              <span className="text-text-subtle block uppercase text-[10px]">NETWORK LATENCY</span>
              <span className="text-emerald-400 font-bold text-xs mt-0.5 block">⚡ {currentHub.ping} Average</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeImpactSection;
