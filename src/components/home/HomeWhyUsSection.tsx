import React from 'react';
import { Link } from 'react-router-dom';
import {
  Palette,
  GitFork,
  Code2,
  MousePointerClick,
  Infinity,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ViewportVideo } from '../common/ViewportVideo';

export const HomeWhyUsSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center py-20 sm:py-28 bg-[#090A0C] border-b border-surface-border-subtle text-left overflow-hidden" id="why-us">
      {/* Background High-Definition Ambient Cyber Wave Video Loop - Viewport-gated without per-frame CSS filter readback */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0 flex items-center justify-center"
        style={{ contain: 'strict' }}
      >
        <ViewportVideo
          src="/assets/video/why_us_bg_loop.mp4"
          type="video/mp4"
          className="w-full h-full min-w-full min-h-full object-cover opacity-70 pointer-events-none"
        />
        {/* Soft edge blend gradients at the boundaries */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, #090A0C 0%, rgba(9,10,12,0.16) 15%, rgba(9,10,12,0.16) 85%, #090A0C 100%)',
          }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto relative z-10">
        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-16 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
            Built for{' '}
            <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
              ambitious founders
            </span>{' '}
            and engineering teams.
          </h2>

          <p className="font-sans text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            We pair senior engineering capability with understated, intentional design craft to build digital products that scale reliably from day one.
          </p>
        </div>

        {/* ================= FEATURED: TEAM OF BRILLIANCE BANNER ================= */}
        <div className="p-7 sm:p-10 lg:p-12 rounded-3xl liquid-glass-card mb-12 sm:mb-16 shadow-[0_25px_80px_rgba(0,0,0,0.8),0_0_60px_rgba(56,189,248,0.2)] border border-cyan-500/40 relative overflow-hidden group">
          <div className="liquid-glass-sheen" />
          <div className="liquid-glass-lip" />

          {/* Ambient Inner Glow Aura */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-500/20 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-purple-600/20 blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Two Rounded PFPs + 10+ Badge & Narrative */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-4">
                {/* Two Rounded PFPs + 10+ Badge (Small & Compact) */}
                <div className="flex items-center -space-x-2.5">
                  <div className="relative group/pfp">
                    <img
                      src="/assets/founder/bilawal_feroze.jpg"
                      alt="Bilawal Feroze - Founder & Lead Systems Architect"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#090A0C] object-cover ring-1.5 ring-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-1.5 border-[#090A0C] shadow-sm" title="Active in Studio" />
                  </div>

                  <div className="relative group/pfp">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                      alt="Senior Product & Graphics Specialist"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#090A0C] object-cover ring-1.5 ring-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.5)]"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-cyan-400 border-1.5 border-[#090A0C] shadow-sm" title="Real-Time Systems" />
                  </div>

                  {/* 10+ Avatar Pill with Luminescent Gradient */}
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#090A0C] bg-gradient-to-br from-cyan-500/40 via-indigo-600/50 to-purple-600/40 ring-1.5 ring-cyan-300 text-white font-mono text-[10px] sm:text-[11px] font-bold flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)] tracking-tight backdrop-blur-md">
                    10+
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-xs font-mono text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span className="font-semibold">Top 1% Multidisciplinary Pods</span>
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                  A team of brilliance with a unique set of skills.
                </h3>
                <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed font-normal max-w-xl">
                  A focused collective of AI researchers, distributed systems architects, real-time 3D shader developers, and product engineers turning complex technical visions into calm, high-throughput digital software.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)] hover:scale-105 group/link"
                >
                  <span>Explore Engineering Ethos &amp; Roster</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: Specialized Capability Matrix with Vivid Accents */}
            <div className="lg:col-span-5 flex flex-col gap-3 bg-[#0b0f17]/90 rounded-2xl p-5 sm:p-6 border border-cyan-500/20 shadow-2xl backdrop-blur-md">
              <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold mb-1 flex items-center justify-between">
                <span>Specialized Disciplines</span>
                <span className="text-slate-400 text-[10px]">PRODUCTION READY</span>
              </div>

              <div className="p-3.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-start gap-3 hover:border-cyan-400/60 transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 mt-1.5 shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                <div>
                  <div className="text-sm font-sans font-semibold text-white">Autonomous AI &amp; Vector Search</div>
                  <div className="text-xs font-mono text-cyan-200/80 mt-0.5">Custom LLM fine-tuning, neural agent workflows, LangChain &amp; PyTorch</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-lime-950/60 border border-lime-500/30 flex items-start gap-3 hover:border-lime-400/60 transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-[#D2FF3A] mt-1.5 shrink-0 shadow-[0_0_10px_rgba(210,255,58,0.8)]" />
                <div>
                  <div className="text-sm font-sans font-semibold text-white">Distributed Systems &amp; Low-Latency</div>
                  <div className="text-xs font-mono text-lime-200/80 mt-0.5">High-throughput Go, Rust, microservices, Kafka &amp; ClickHouse OLAP</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-start gap-3 hover:border-purple-400/60 transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-purple-400 mt-1.5 shrink-0 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                <div>
                  <div className="text-sm font-sans font-semibold text-white">Spatial WebGL &amp; Unity 6 Runtimes</div>
                  <div className="text-xs font-mono text-purple-200/80 mt-0.5">Hardware-accelerated HLSL compute shaders, netcode &amp; locked 60FPS SLA</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= WHY PSYCODES VIVID VALUE PILLARS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Pillar 1: Cyan Glow */}
          <div className="p-7 sm:p-8 rounded-2xl liquid-glass-card border border-cyan-500/30 hover:border-cyan-400/80 flex flex-col justify-between group transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_30px_rgba(34,211,238,0.12)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(34,211,238,0.25)]">
            <div className="liquid-glass-sheen" />
            <div className="liquid-glass-lip" />
            <div className="relative z-10">
              <div className="w-13 h-13 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 mb-5 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all duration-300 shadow-[0_0_25px_rgba(34,211,238,0.4)]">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2 tracking-tight">Creative Engineering</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Every layout, gesture, and micro-transition is architected with purpose and implemented with clean, memory-efficient code.
              </p>
            </div>
            <div className="relative z-10 text-xs font-mono text-cyan-300 pt-5 mt-5 border-t border-cyan-500/20 flex items-center justify-between">
              <span className="font-semibold">Precision &amp; Polish</span>
              <span className="text-cyan-400 font-bold">Sub-16ms Rendering</span>
            </div>
          </div>

          {/* Pillar 2: Emerald / Lime Glow */}
          <div className="p-7 sm:p-8 rounded-2xl liquid-glass-card border border-emerald-500/30 hover:border-emerald-400/80 flex flex-col justify-between group transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_30px_rgba(52,211,153,0.12)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(52,211,153,0.25)]">
            <div className="liquid-glass-sheen" />
            <div className="liquid-glass-lip" />
            <div className="relative z-10">
              <div className="w-13 h-13 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 mb-5 group-hover:bg-emerald-400 group-hover:text-slate-950 transition-all duration-300 shadow-[0_0_25px_rgba(52,211,153,0.4)]">
                <GitFork className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2 tracking-tight">Scalable Architecture</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Engineered for horizontal growth, strict modularity, and zero vendor lock-in to eliminate technical debt before it starts.
              </p>
            </div>
            <div className="relative z-10 text-xs font-mono text-emerald-300 pt-5 mt-5 border-t border-emerald-500/20 flex items-center justify-between">
              <span className="font-semibold">Resilient Backends</span>
              <span className="text-emerald-400 font-bold">Stateless &amp; Elastic</span>
            </div>
          </div>

          {/* Pillar 3: Purple / Fuchsia Glow */}
          <div className="p-7 sm:p-8 rounded-2xl liquid-glass-card border border-purple-500/30 hover:border-purple-400/80 flex flex-col justify-between group transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_30px_rgba(168,85,247,0.12)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(168,85,247,0.25)]">
            <div className="liquid-glass-sheen" />
            <div className="liquid-glass-lip" />
            <div className="relative z-10">
              <div className="w-13 h-13 rounded-2xl bg-purple-500/20 border border-purple-400/50 flex items-center justify-center text-purple-300 mb-5 group-hover:bg-purple-400 group-hover:text-slate-950 transition-all duration-300 shadow-[0_0_25px_rgba(168,85,247,0.4)]">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2 tracking-tight">Modern Technology</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Deep mastery across Flutter, Unity, Rust, Go, TypeScript, and modern AI stacks—unencumbered by legacy technical debt.
              </p>
            </div>
            <div className="relative z-10 text-xs font-mono text-purple-300 pt-5 mt-5 border-t border-purple-500/20 flex items-center justify-between">
              <span className="font-semibold">Cutting-Edge Runtimes</span>
              <span className="text-purple-400 font-bold">High Velocity</span>
            </div>
          </div>

          {/* Pillar 4: Amber / Gold Glow */}
          <div className="p-7 sm:p-8 rounded-2xl liquid-glass-card border border-amber-500/30 hover:border-amber-400/80 flex flex-col justify-between group transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_30px_rgba(251,191,36,0.12)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(251,191,36,0.25)]">
            <div className="liquid-glass-sheen" />
            <div className="liquid-glass-lip" />
            <div className="relative z-10">
              <div className="w-13 h-13 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 mb-5 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-300 shadow-[0_0_25px_rgba(251,191,36,0.4)]">
                <MousePointerClick className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2 tracking-tight">Intuitive User Experience</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Calm, ergonomic interfaces focused on user workflows, accessibility standards, and frictionless interaction speeds.
              </p>
            </div>
            <div className="relative z-10 text-xs font-mono text-amber-300 pt-5 mt-5 border-t border-amber-500/20 flex items-center justify-between">
              <span className="font-semibold">Human-Centered</span>
              <span className="text-amber-400 font-bold">WCAG Compliant</span>
            </div>
          </div>

          {/* Pillar 5 (2 Cols Span): Vibrant Cosmic Cyan/Sky */}
          <div className="lg:col-span-2 p-7 sm:p-8 rounded-2xl liquid-glass-card border border-sky-500/40 hover:border-sky-300/80 flex flex-col justify-between group transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_35px_rgba(56,189,248,0.15)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_45px_rgba(56,189,248,0.3)]">
            <div className="liquid-glass-sheen" />
            <div className="liquid-glass-lip" />
            <div className="relative z-10">
              <div className="w-13 h-13 rounded-2xl bg-sky-500/20 border border-sky-400/50 flex items-center justify-center text-sky-300 mb-5 group-hover:bg-sky-400 group-hover:text-slate-950 transition-all duration-300 shadow-[0_0_25px_rgba(56,189,248,0.4)]">
                <Infinity className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2 tracking-tight">End-to-End Product Lifecycle</h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl font-normal">
                From discovery research and architectural design to production build, edge deployment, and sustained post-launch iteration, we partner with teams across the entire product roadmap.
              </p>
            </div>
            <div className="relative z-10 flex items-center justify-between text-xs font-mono text-text-subtle pt-5 mt-5 border-t border-sky-500/20">
              <span className="text-cyan-300 font-bold tracking-wider">100% COMPLETE IP OWNERSHIP</span>
              <span className="text-sky-400 font-semibold">TURNKEY DELIVERY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeWhyUsSection;