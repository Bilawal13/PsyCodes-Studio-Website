import React from 'react';
import {
  Code2,
  Smartphone,
  Gamepad2,
  ShoppingBag,
  Cpu,
  Workflow,
  Bot,
  Camera,
  Film,
  Sparkles,
  Palette,
  Layers,
  Box,
  Server,
  GitBranch,
  ShieldCheck,
  Activity,
} from 'lucide-react';

/**
 * Pillar 01 Visual Artwork: Development & Engineering (Electric Blue #4263EB + Cyan #00DDEB)
 * Optimized with pure GPU CSS animations and zero nested backdrop-filter passes for butter-smooth card slides.
 */
export const DevelopmentArtwork: React.FC = React.memo(() => {
  return (
    <div className="relative w-full h-full min-h-[260px] flex items-center justify-center select-none pointer-events-none overflow-hidden">
      {/* Ambient Electric Blue & Cyan Aura */}
      <div className="absolute w-72 h-72 rounded-full bg-[#4263EB]/18 blur-3xl" />
      <div className="absolute w-44 h-44 rounded-full bg-[#00DDEB]/12 blur-2xl translate-x-10 -translate-y-8" />

      {/* Subtle Swiss Architectural Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.14]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dev-swiss-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#4263EB" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dev-swiss-grid)" />
      </svg>

      {/* Central Modular Architecture Frame */}
      <div className="relative z-10 w-64 sm:w-72 rounded-2xl bg-[#080C18]/95 border border-[#4263EB]/35 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#4263EB]" />
            <span className="w-2 h-2 rounded-full bg-[#00DDEB]/70" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-mono text-[#6D8BFF] tracking-wider uppercase">
            01 // ENGINEERING
          </span>
        </div>

        {/* Modular Stack Blocks */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#101426]/95 border border-white/[0.07] flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#00DDEB] shrink-0" />
            <span className="text-[11px] font-mono text-white/90">Web &amp; SaaS</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101426]/95 border border-white/[0.07] flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-[#6D8BFF] shrink-0" />
            <span className="text-[11px] font-mono text-white/90">Mobile Apps</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101426]/95 border border-white/[0.07] flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-[#6D8BFF] shrink-0" />
            <span className="text-[11px] font-mono text-white/90">Unity Games</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101426]/95 border border-white/[0.07] flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#00DDEB] shrink-0" />
            <span className="text-[11px] font-mono text-white/90">Commerce</span>
          </div>
        </div>

        {/* Subtle Code Bar */}
        <div className="mt-3 pt-3 border-t border-white/[0.07] flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>FULL-STACK · API · DB</span>
          <span className="text-[#00DDEB]">BUILD READY</span>
        </div>
      </div>

      {/* Floating Subtle Pill */}
      <div className="absolute top-6 right-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-[#4263EB]/40 shadow-xl flex items-center gap-2 animate-float-gentle">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00DDEB]" />
        <span className="text-[10px] font-mono text-slate-200">Web · Mobile · Games</span>
      </div>
    </div>
  );
});
DevelopmentArtwork.displayName = 'DevelopmentArtwork';

/**
 * Pillar 02 Visual Artwork: AI Solutions & Automation (Violet #7957D5 + Cyan #00DDEB)
 */
export const AiAutomationArtwork: React.FC = React.memo(() => {
  return (
    <div className="relative w-full h-full min-h-[260px] flex items-center justify-center select-none pointer-events-none overflow-hidden">
      {/* Ambient Violet Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-[#7957D5]/20 blur-3xl" />

      {/* Dual Orbit Rings */}
      <div className="absolute w-60 h-60 rounded-full border border-[#7957D5]/25 border-dashed animate-[spin_28s_linear_infinite] will-change-transform motion-reduce:animate-none" />
      <div className="absolute w-44 h-44 rounded-full border border-[#00DDEB]/25 animate-[spin_18s_linear_infinite_reverse] will-change-transform motion-reduce:animate-none" />

      {/* Central Neural Node */}
      <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#7957D5] via-[#4263EB] to-[#00DDEB] p-[1.5px] shadow-[0_0_50px_rgba(121,87,213,0.42)]">
        <div className="w-full h-full rounded-full bg-[#080C18]/95 flex flex-col items-center justify-center text-center p-3">
          <Cpu className="w-7 h-7 text-[#C4B5FD] mb-1.5" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-white font-semibold">
            AI CORE
          </span>
          <span className="text-[9px] font-mono text-[#A78BFA] mt-0.5">
            AGENTS &amp; FLOWS
          </span>
        </div>
      </div>

      {/* Floating Capability Nodes */}
      <div className="absolute top-6 left-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-[#7957D5]/40 shadow-xl flex items-center gap-2 animate-float-gentle">
        <Workflow className="w-3.5 h-3.5 text-[#A78BFA]" />
        <span className="text-[10px] font-mono text-slate-200">n8n Workflows</span>
      </div>

      <div className="absolute bottom-6 right-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-[#7957D5]/40 shadow-xl flex items-center gap-2 animate-float-reverse">
        <Bot className="w-3.5 h-3.5 text-[#00DDEB]" />
        <span className="text-[10px] font-mono text-slate-200">Intelligent Agents</span>
      </div>
    </div>
  );
});
AiAutomationArtwork.displayName = 'AiAutomationArtwork';

/**
 * Pillar 03 Visual Artwork: Content Creation & AI Media (Pink / Magenta #EC4899)
 */
export const ContentMediaArtwork: React.FC = React.memo(() => {
  return (
    <div className="relative w-full h-full min-h-[260px] flex items-center justify-center select-none pointer-events-none overflow-hidden">
      {/* Ambient Magenta Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-pink-500/18 blur-3xl" />

      {/* Studio Viewfinder Composition Frame */}
      <div className="relative z-10 w-64 sm:w-72 rounded-2xl bg-[#080C18]/95 border border-pink-500/30 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
        {/* Corner Reticles */}
        <div className="relative rounded-xl bg-gradient-to-br from-pink-500/15 via-[#101426] to-fuchsia-600/15 border border-white/10 p-5 flex flex-col items-center justify-center text-center min-h-[126px]">
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-pink-400/70" />
          <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-pink-400/70" />
          <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-pink-400/70" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-pink-400/70" />

          <div className="w-11 h-11 rounded-full bg-pink-500/20 border border-pink-400/40 flex items-center justify-center mb-2">
            <Camera className="w-5 h-5 text-pink-300" />
          </div>
          <span className="text-[11px] font-mono text-white tracking-wider uppercase font-semibold">
            STUDIO VISUAL FRAME
          </span>
          <span className="text-[10px] font-mono text-pink-300/80 mt-0.5">
            PHOTO · AI ADS · MOTION
          </span>
        </div>

        {/* Minimal Motion Timeline Bars */}
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-400" />
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-fuchsia-400 to-[#7957D5]" />
          </div>
        </div>
      </div>

      {/* Floating Media Badges */}
      <div className="absolute top-6 right-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-pink-500/40 shadow-xl flex items-center gap-2 animate-float-gentle">
        <Sparkles className="w-3.5 h-3.5 text-pink-400" />
        <span className="text-[10px] font-mono text-pink-100">AI Product Ads</span>
      </div>

      <div className="absolute bottom-6 left-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-pink-500/40 shadow-xl flex items-center gap-2 animate-float-reverse">
        <Film className="w-3.5 h-3.5 text-fuchsia-300" />
        <span className="text-[10px] font-mono text-pink-100">AI Video &amp; Reels</span>
      </div>
    </div>
  );
});
ContentMediaArtwork.displayName = 'ContentMediaArtwork';

/**
 * Pillar 04 Visual Artwork: Design & Branding (Amber #F59E0B)
 */
export const DesignBrandingArtwork: React.FC = React.memo(() => {
  return (
    <div className="relative w-full h-full min-h-[260px] flex items-center justify-center select-none pointer-events-none overflow-hidden">
      {/* Ambient Amber Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-amber-500/15 blur-3xl" />

      {/* Geometric Wireframe + Brand Token Card */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="relative w-40 h-40 flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full animate-[spin_26s_linear_infinite] will-change-transform motion-reduce:animate-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="100,16 172,58 172,142 100,184 28,142 28,58"
              stroke="rgba(245, 158, 11, 0.45)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <polygon
              points="100,40 152,70 152,130 100,160 48,130 48,70"
              stroke="rgba(251, 191, 36, 0.75)"
              strokeWidth="1.75"
            />
            <line x1="100" y1="40" x2="100" y2="160" stroke="rgba(253, 230, 138, 0.4)" strokeWidth="1" />
            <line x1="48" y1="70" x2="152" y2="130" stroke="rgba(253, 230, 138, 0.4)" strokeWidth="1" />
            <line x1="48" y1="130" x2="152" y2="70" stroke="rgba(253, 230, 138, 0.4)" strokeWidth="1" />
            <circle cx="100" cy="40" r="3.5" fill="#FBBF24" />
            <circle cx="152" cy="70" r="3.5" fill="#FBBF24" />
            <circle cx="152" cy="130" r="3.5" fill="#FBBF24" />
            <circle cx="100" cy="160" r="3.5" fill="#FBBF24" />
            <circle cx="48" cy="130" r="3.5" fill="#FBBF24" />
            <circle cx="48" cy="70" r="3.5" fill="#FBBF24" />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-[#080C18]/95 border border-amber-400/45 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.28)]">
              <span className="font-display font-bold text-xl text-amber-200 tracking-tight">
                Aa
              </span>
            </div>
          </div>
        </div>

        {/* Brand Color Swatches Bar */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#080C18]/95 border border-amber-500/30 shadow-xl">
          <span className="w-3.5 h-3.5 rounded-full bg-[#4263EB]" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#00DDEB]" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#7957D5]" />
          <span className="w-3.5 h-3.5 rounded-full bg-amber-400" />
          <span className="text-[10px] font-mono text-amber-100/90 ml-1">DESIGN SYSTEMS</span>
        </div>
      </div>

      {/* Floating Badges */}
      <div className="absolute top-6 left-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-amber-500/40 shadow-xl flex items-center gap-2 animate-float-gentle">
        <Palette className="w-3.5 h-3.5 text-amber-300" />
        <span className="text-[10px] font-mono text-amber-100">Brand Identity</span>
      </div>

      <div className="absolute bottom-6 right-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-amber-500/40 shadow-xl flex items-center gap-2 animate-float-reverse">
        <Box className="w-3.5 h-3.5 text-amber-300" />
        <span className="text-[10px] font-mono text-amber-100">UI/UX &amp; 3D Assets</span>
      </div>
    </div>
  );
});
DesignBrandingArtwork.displayName = 'DesignBrandingArtwork';

/**
 * Pillar 05 Visual Artwork: DevOps & Cloud Solutions (Cyan #00DDEB + Electric Blue #4263EB)
 */
export const DevOpsCloudArtwork: React.FC = React.memo(() => {
  return (
    <div className="relative w-full h-full min-h-[260px] flex items-center justify-center select-none pointer-events-none overflow-hidden">
      {/* Ambient Cyan & Blue Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-[#00DDEB]/15 blur-3xl" />
      <div className="absolute w-44 h-44 rounded-full bg-[#4263EB]/18 blur-2xl -translate-x-10 translate-y-8" />

      {/* Subtle Infrastructure Topology Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.14]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="devops-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="1" fill="#00DDEB" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#devops-grid)" />
      </svg>

      {/* Central Cloud Pipeline Console */}
      <div className="relative z-10 w-64 sm:w-72 rounded-2xl bg-[#080C18]/95 border border-[#00DDEB]/35 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00DDEB]" />
            <span className="w-2 h-2 rounded-full bg-[#4263EB]" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-mono text-[#00DDEB] tracking-wider uppercase">
            05 // CLOUD OPS
          </span>
        </div>

        {/* Deployment Stages */}
        <div className="space-y-2">
          <div className="p-2.5 rounded-xl bg-[#101426]/95 border border-white/[0.07] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch className="w-3.5 h-3.5 text-[#00DDEB] shrink-0" />
              <span className="text-[11px] font-mono text-white/90">CI/CD Pipeline</span>
            </div>
            <span className="text-[9px] font-mono text-[#00DDEB]">ACTIVE</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101426]/95 border border-white/[0.07] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Server className="w-3.5 h-3.5 text-[#6D8BFF] shrink-0" />
              <span className="text-[11px] font-mono text-white/90">Cloud &amp; Docker</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">SCALED</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101426]/95 border border-white/[0.07] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00DDEB] shrink-0" />
              <span className="text-[11px] font-mono text-white/90">SSL &amp; Backups</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">VERIFIED</span>
          </div>
        </div>
      </div>

      {/* Floating Status Badges */}
      <div className="absolute top-6 right-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-[#00DDEB]/40 shadow-xl flex items-center gap-2 animate-float-gentle">
        <Activity className="w-3.5 h-3.5 text-[#00DDEB]" />
        <span className="text-[10px] font-mono text-slate-200">Monitoring</span>
      </div>

      <div className="absolute bottom-6 left-5 px-3 py-1.5 rounded-full bg-[#080C18]/95 border border-[#4263EB]/40 shadow-xl flex items-center gap-2 animate-float-reverse">
        <Server className="w-3.5 h-3.5 text-[#6D8BFF]" />
        <span className="text-[10px] font-mono text-slate-200">Cloud Hosting</span>
      </div>
    </div>
  );
});
DevOpsCloudArtwork.displayName = 'DevOpsCloudArtwork';

// Re-export legacy names cleanly if referenced elsewhere
export const AiVisualArtwork = AiAutomationArtwork;
export const SaasVisualArtwork = DevelopmentArtwork;
export const GameVisualArtwork = DesignBrandingArtwork;
export const MobileVisualArtwork = ContentMediaArtwork;
export const AuditVisualArtwork = Layers;
