import React from 'react';
import {
  ShoppingBag,
  Sparkles,
  Check,
  ShieldCheck,
  Cpu,
  Database,
  Mail,
  FileText,
  Camera,
  Play,
  GitBranch,
  Box,
  Server,
  Activity,
} from 'lucide-react';

interface OfferingVisualProps {
  offeringId: string;
}

/**
 * ServiceOfferingVisual - Unique, compact 16:9 art-directed visual treatment
 * for each of the 23 individual offerings across all 5 PsyCodes Studio service categories.
 * Combines authentic PsyCodes project/brand assets with bespoke architectural/UI compositions.
 */
export const ServiceOfferingVisual: React.FC<OfferingVisualProps> = React.memo(({ offeringId }) => {
  switch (offeringId) {
    /* ==================== 01. DEVELOPMENT & ENGINEERING ==================== */

    case 'business-websites':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#080C18] border border-white/[0.06] select-none">
          <img
            src="/assets/images/mockups/psycodes_macbook_obsidian.jpg"
            alt="Responsive desktop and mobile website mockup"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-500 ease-out motion-reduce:transition-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/80 via-transparent to-[#080C18]/20" />
          {/* Companion Mobile Responsive Frame */}
          <div className="absolute right-3 bottom-3 w-12 h-20 rounded-lg bg-[#0B1120]/95 border border-[#4263EB]/50 p-1.5 shadow-xl flex flex-col gap-1 group-hover:-translate-y-0.5 transition-transform duration-500">
            <div className="w-4 h-0.5 rounded-full bg-white/25 mx-auto" />
            <div className="w-full h-5 rounded bg-gradient-to-br from-[#4263EB]/45 to-[#00DDEB]/25" />
            <div className="w-3/4 h-1 rounded bg-white/30" />
            <div className="w-full h-1 rounded bg-white/15" />
            <div className="mt-auto w-full h-2.5 rounded bg-[#00DDEB]/80" />
          </div>
        </div>
      );

    case 'ecommerce-stores':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0B1226] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-center select-none">
          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#4263EB]/20 blur-2xl" />
          <div className="relative z-10 w-full max-w-[230px] rounded-xl bg-[#080C18]/95 border border-white/10 p-3 shadow-2xl group-hover:scale-[1.03] transition-transform duration-500">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">STOREFRONT</span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#00DDEB]/15 text-[#00DDEB] text-[9px] font-mono">
                <ShoppingBag className="w-2.5 h-2.5" /> 2
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2.5 items-center">
              <div className="col-span-5 aspect-square rounded-lg bg-gradient-to-br from-[#4263EB]/30 via-[#101426] to-[#00DDEB]/20 border border-white/10 flex items-center justify-center">
                <div className="w-7 h-9 rounded-md bg-gradient-to-b from-slate-200/80 to-slate-500/40 shadow-md" />
              </div>
              <div className="col-span-7 flex flex-col gap-1.5">
                <div className="h-2 w-4/5 rounded bg-white/80" />
                <div className="h-1.5 w-3/5 rounded bg-slate-500/70" />
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono font-bold text-[#00DDEB]">$148</span>
                  <span className="px-2 py-0.5 rounded bg-[#4263EB] text-[8px] font-mono text-white">
                    ADD TO CART
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'mobile-applications':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0C1328] via-[#101426] to-[#080C18] border border-white/[0.06] flex items-center justify-center gap-3 p-3 select-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(66,99,235,0.22),transparent_65%)]" />
          {/* Authentic PsyCodes FitLyfe App Screens */}
          <div className="relative z-10 w-[76px] h-[132px] rounded-xl overflow-hidden border border-white/15 shadow-2xl -rotate-6 translate-y-2 group-hover:-rotate-3 group-hover:translate-y-0 transition-transform duration-500">
            <img
              src="/assets/projects/fitlyfe/dashboard_summary.jpg"
              alt="Mobile application dashboard screen"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="relative z-20 w-[82px] h-[142px] rounded-xl overflow-hidden border border-[#00DDEB]/40 shadow-2xl rotate-3 -translate-y-1 group-hover:rotate-1 group-hover:-translate-y-2 transition-transform duration-500">
            <img
              src="/assets/projects/fitlyfe/goal_calculator_pathways.jpg"
              alt="Mobile application pathways interface"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      );

    case 'web-applications':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0A1124] via-[#101426] to-[#080C18] border border-white/[0.06] p-3.5 flex items-center justify-center select-none">
          <div className="w-full h-full rounded-lg bg-[#080C18]/95 border border-[#4263EB]/30 p-2.5 flex gap-2.5 shadow-xl group-hover:scale-[1.02] transition-transform duration-500">
            {/* Sidebar */}
            <div className="w-10 border-r border-white/[0.07] pr-2 flex flex-col gap-1.5">
              <div className="w-4 h-4 rounded bg-[#4263EB]/30 border border-[#4263EB]/50 mb-1" />
              <div className="h-1.5 w-full rounded bg-[#00DDEB]/60" />
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
            </div>
            {/* Main Dashboard Area */}
            <div className="flex-1 flex flex-col justify-between gap-2">
              <div className="grid grid-cols-3 gap-1.5">
                <div className="rounded bg-white/[0.04] border border-white/[0.06] p-1.5">
                  <div className="h-1 w-6 bg-slate-500 rounded mb-1" />
                  <div className="h-2 w-8 bg-[#00DDEB]/80 rounded" />
                </div>
                <div className="rounded bg-white/[0.04] border border-white/[0.06] p-1.5">
                  <div className="h-1 w-6 bg-slate-500 rounded mb-1" />
                  <div className="h-2 w-8 bg-[#6D8BFF]/80 rounded" />
                </div>
                <div className="rounded bg-white/[0.04] border border-white/[0.06] p-1.5">
                  <div className="h-1 w-6 bg-slate-500 rounded mb-1" />
                  <div className="h-2 w-7 bg-white/70 rounded" />
                </div>
              </div>
              {/* Bar Chart */}
              <div className="flex-1 rounded bg-white/[0.02] border border-white/[0.05] px-2.5 py-2 flex items-end gap-1.5">
                {[38, 62, 48, 82, 70, 94, 78].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-t-sm ${
                      i === 5
                        ? 'bg-gradient-to-t from-[#4263EB] to-[#00DDEB]'
                        : 'bg-[#4263EB]/35'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'games-interactive':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-b from-[#131633] via-[#1B1842] to-[#080C18] border border-white/[0.06] select-none">
          {/* Stylized 2.5D Twilight Horizon */}
          <svg
            viewBox="0 0 320 180"
            className="w-full h-full group-hover:scale-105 transition-transform duration-500"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="game-moon" cx="72%" cy="28%" r="28%">
                <stop offset="0%" stopColor="#00DDEB" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#00DDEB" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="320" height="180" fill="url(#game-moon)" />
            <circle cx="232" cy="48" r="18" fill="#E0F7FA" opacity="0.9" />
            {/* Layered Low-Poly Mountain Silhouettes */}
            <path d="M0 135 L58 78 L112 122 L176 66 L245 118 L320 82 L320 180 L0 180 Z" fill="#171E3E" />
            <path d="M0 150 L44 108 L98 140 L156 96 L220 142 L288 106 L320 128 L320 180 L0 180 Z" fill="#0F142C" />
            {/* Isometric Platform + Glowing Character Core */}
            <polygon points="160,118 202,134 160,150 118,134" fill="#4263EB" fillOpacity="0.35" stroke="#00DDEB" strokeWidth="1" />
            <circle cx="160" cy="120" r="8" fill="#00DDEB" />
            <circle cx="160" cy="120" r="14" fill="#00DDEB" opacity="0.2" />
          </svg>
          {/* Minimal Game HUD Bar */}
          <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[9px] font-mono">
            <span className="px-2 py-0.5 rounded bg-[#080C18]/80 border border-white/10 text-[#00DDEB]">
              UNITY · 60 FPS
            </span>
            <span className="px-2 py-0.5 rounded bg-[#080C18]/80 border border-white/10 text-slate-300">
              2D / 3D
            </span>
          </div>
        </div>
      );

    case 'custom-software-solutions':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0A1022] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-center select-none">
          <div className="relative w-full max-w-[240px] flex items-center justify-between group-hover:scale-[1.03] transition-transform duration-500">
            {/* Connecting Line */}
            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-[#4263EB] via-[#00DDEB] to-[#7957D5] opacity-60" />
            <div className="relative z-10 flex flex-col items-center gap-1">
              <div className="w-11 h-11 rounded-xl bg-[#080C18] border border-[#4263EB]/50 flex items-center justify-center text-[#6D8BFF] shadow-lg">
                <Database className="w-4 h-4" />
              </div>
              <span className="text-[8px] font-mono text-slate-400">DATA</span>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-1">
              <div className="w-13 h-13 rounded-2xl bg-[#101426] border border-[#00DDEB]/60 flex items-center justify-center text-[#00DDEB] shadow-[0_0_24px_rgba(0,221,235,0.22)]">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[8px] font-mono text-[#00DDEB]">CORE API</span>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-1">
              <div className="w-11 h-11 rounded-xl bg-[#080C18] border border-[#7957D5]/50 flex items-center justify-center text-[#A78BFA] shadow-lg">
                <Server className="w-4 h-4" />
              </div>
              <span className="text-[8px] font-mono text-slate-400">CLIENT</span>
            </div>
          </div>
        </div>
      );

    /* ==================== 02. AI SOLUTIONS & AUTOMATION ==================== */

    case 'business-process-automation':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#140F2A] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-center select-none">
          <div className="relative w-full max-w-[250px] flex items-center justify-between gap-2 group-hover:scale-[1.03] transition-transform duration-500">
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-px border-t border-dashed border-[#A78BFA]/50" />
            {[
              { label: 'TRIGGER', color: 'border-[#7957D5]/60 text-[#C4B5FD]' },
              { label: 'PROCESS', color: 'border-[#00DDEB]/60 text-[#00DDEB]' },
              { label: 'SYNC', color: 'border-[#4263EB]/60 text-[#6D8BFF]' },
            ].map((node, i) => (
              <div
                key={node.label}
                className={`relative z-10 px-2.5 py-2 rounded-xl bg-[#080C18]/95 border ${node.color} shadow-lg flex flex-col items-center gap-1`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span className="text-[8px] font-mono tracking-wider font-semibold">
                  0{i + 1} {node.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ai-chatbots-assistants':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#15102B] via-[#101426] to-[#080C18] border border-white/[0.06] p-3.5 flex items-center justify-center select-none">
          <div className="w-full max-w-[235px] flex flex-col gap-2 group-hover:scale-[1.02] transition-transform duration-500">
            <div className="self-end max-w-[75%] px-3 py-1.5 rounded-2xl rounded-br-sm bg-white/[0.07] border border-white/10 text-[10px] font-sans text-slate-200">
              Summarize today&apos;s inbound leads
            </div>
            <div className="self-start max-w-[85%] px-3 py-2 rounded-2xl rounded-bl-sm bg-[#7957D5]/20 border border-[#7957D5]/45 text-[10px] font-sans text-slate-100 flex items-start gap-2">
              <Sparkles className="w-3 h-3 text-[#00DDEB] shrink-0 mt-0.5" />
              <span>14 qualified inquiries routed to CRM with follow-ups drafted.</span>
            </div>
          </div>
        </div>
      );

    case 'ai-powered-applications':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#12102A] via-[#101426] to-[#080C18] border border-white/[0.06] p-3.5 flex items-center justify-center select-none">
          <div className="w-full max-w-[235px] rounded-xl bg-[#080C18]/95 border border-[#7957D5]/35 p-2.5 space-y-2 shadow-xl group-hover:scale-[1.02] transition-transform duration-500">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-[#00DDEB]/35">
              <Sparkles className="w-3 h-3 text-[#00DDEB]" />
              <span className="text-[9px] font-mono text-slate-300">Semantic AI Search...</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-2 py-1 rounded bg-[#7957D5]/15 border border-[#7957D5]/25">
                <span className="h-1.5 w-24 rounded bg-white/75" />
                <span className="text-[8px] font-mono text-[#00DDEB]">98%</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.03]">
                <span className="h-1.5 w-20 rounded bg-white/40" />
                <span className="text-[8px] font-mono text-slate-400">91%</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'custom-ai-agents-tools':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#16102E] via-[#101426] to-[#080C18] border border-white/[0.06] flex items-center justify-center select-none">
          <div className="relative w-52 h-28 flex items-center justify-center group-hover:scale-[1.04] transition-transform duration-500">
            {/* Orbit ring */}
            <div className="absolute w-24 h-24 rounded-full border border-dashed border-[#7957D5]/40" />
            {/* Center Agent Hub */}
            <div className="relative z-10 w-11 h-11 rounded-full bg-gradient-to-br from-[#7957D5] to-[#00DDEB] p-[1px] shadow-[0_0_24px_rgba(121,87,213,0.45)]">
              <div className="w-full h-full rounded-full bg-[#080C18] flex items-center justify-center">
                <Cpu className="w-4 h-4 text-[#C4B5FD]" />
              </div>
            </div>
            {/* Tool Satellites */}
            <div className="absolute top-1 left-4 px-2 py-1 rounded-md bg-[#080C18] border border-white/15 flex items-center gap-1 text-[8px] font-mono text-slate-300">
              <Mail className="w-2.5 h-2.5 text-[#00DDEB]" /> Mail
            </div>
            <div className="absolute bottom-1 left-5 px-2 py-1 rounded-md bg-[#080C18] border border-white/15 flex items-center gap-1 text-[8px] font-mono text-slate-300">
              <FileText className="w-2.5 h-2.5 text-[#A78BFA]" /> Docs
            </div>
            <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-[#080C18] border border-white/15 flex items-center gap-1 text-[8px] font-mono text-slate-300">
              <Database className="w-2.5 h-2.5 text-[#6D8BFF]" /> CRM
            </div>
          </div>
        </div>
      );

    /* ==================== 03. CONTENT CREATION & AI MEDIA ==================== */

    case 'product-photography-visuals':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-b from-[#1D1128] via-[#120E1E] to-[#080C18] border border-white/[0.06] flex items-center justify-center select-none">
          {/* Studio Spotlight */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-36 h-36 rounded-full bg-pink-500/20 blur-2xl" />
          {/* Viewfinder Corner Reticles */}
          <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-pink-400/60" />
          <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-pink-400/60" />
          <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-pink-400/60" />
          <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-pink-400/60" />
          {/* Sculptural Matte Product Silhouette on Studio Plinth */}
          <div className="relative z-10 flex flex-col items-center group-hover:scale-105 transition-transform duration-500">
            <div className="w-8 h-12 rounded-t-lg rounded-b-sm bg-gradient-to-br from-slate-200/30 via-slate-700/60 to-slate-950 border border-white/20 shadow-[0_12px_25px_rgba(0,0,0,0.8)] relative">
              <div className="w-3.5 h-2.5 rounded-t bg-slate-900 border border-white/25 mx-auto -mt-2.5" />
              <div className="absolute inset-y-1.5 left-1 w-0.5 bg-gradient-to-b from-pink-300/70 to-transparent rounded-full" />
            </div>
            <div className="w-20 h-3 rounded-[100%] bg-gradient-to-r from-transparent via-white/15 to-transparent mt-1 border-t border-white/15" />
          </div>
          <div className="absolute bottom-2.5 right-4 flex items-center gap-1 text-[8px] font-mono text-pink-300/80">
            <Camera className="w-2.5 h-2.5" /> STUDIO RAW
          </div>
        </div>
      );

    case 'brand-campaign-content':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#1C1026] via-[#101426] to-[#080C18] border border-white/[0.06] p-3.5 flex items-center justify-center select-none">
          <div className="w-full h-full grid grid-cols-12 gap-2 group-hover:scale-[1.02] transition-transform duration-500">
            <div className="col-span-7 rounded-lg bg-gradient-to-br from-pink-500/25 via-[#151129] to-[#4263EB]/25 border border-white/10 p-2.5 flex flex-col justify-between">
              <span className="text-[8px] font-mono uppercase tracking-widest text-pink-300">CAMPAIGN 01</span>
              <span className="font-display text-sm font-bold text-white leading-tight">
                Visual Story
              </span>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-lg bg-white/[0.04] border border-white/10 p-2 flex items-end">
                <div className="w-full h-1.5 rounded bg-gradient-to-r from-pink-400 to-fuchsia-400" />
              </div>
              <div className="flex-1 rounded-lg bg-white/[0.04] border border-white/10 p-2 flex items-center justify-center text-[8px] font-mono text-slate-300">
                SOCIAL · WEB
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-product-advertisements':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#20102A] via-[#121226] to-[#080C18] border border-white/[0.06] flex items-center justify-center select-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(236,72,153,0.24),transparent_60%)]" />
          <div className="relative z-10 flex items-center gap-3 group-hover:scale-105 transition-transform duration-500">
            <div className="w-16 h-20 rounded-xl bg-gradient-to-br from-pink-500/25 to-[#7957D5]/25 border border-pink-400/40 flex flex-col items-center justify-center shadow-2xl">
              <Sparkles className="w-5 h-5 text-pink-300 mb-1" />
              <span className="text-[8px] font-mono text-white/90">AI AD</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-400/35 text-[8px] font-mono text-pink-200">
                HIGH-CONVERSION
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[8px] font-mono text-slate-300">
                4K COMMERCIAL
              </span>
            </div>
          </div>
        </div>
      );

    case 'ai-video-social-content':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#080C18] border border-white/[0.06] select-none">
          <img
            src="/assets/projects/auto-shorts-clipper/cover.jpg"
            alt="AI video and short-form social media production"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-75 group-hover:scale-105 transition-transform duration-500 ease-out motion-reduce:transition-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/90 via-[#080C18]/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-[#080C18]/80 border border-pink-400/60 flex items-center justify-center text-pink-300 shadow-lg">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
          </div>
          {/* Mini Timeline Bar */}
          <div className="absolute bottom-2.5 inset-x-3 h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-pink-500 to-[#00DDEB]" />
          </div>
        </div>
      );

    /* ==================== 04. DESIGN & BRANDING ==================== */

    case 'brand-identity-logo':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#1B1710] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-between gap-3 select-none">
          <div className="flex items-center gap-3 group-hover:scale-[1.03] transition-transform duration-500">
            <div className="w-12 h-12 rounded-xl bg-[#080C18] border border-amber-400/40 flex items-center justify-center p-2 shadow-lg">
              <img
                src="/assets/logo/psycodes_emblem_primary_dark.svg"
                alt="Brand identity emblem specimen"
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white leading-none">Aa</div>
              <div className="text-[8px] font-mono text-amber-300/80 mt-1">GUIDELINES</div>
            </div>
          </div>
          {/* Brand Palette Swatches */}
          <div className="flex flex-col gap-1.5">
            <div className="flex gap-1">
              <span className="w-4 h-4 rounded bg-[#101426] border border-white/15" />
              <span className="w-4 h-4 rounded bg-[#4263EB]" />
              <span className="w-4 h-4 rounded bg-[#00DDEB]" />
              <span className="w-4 h-4 rounded bg-amber-400" />
            </div>
            <span className="text-[8px] font-mono text-slate-400 text-right">COLOR TOKENS</span>
          </div>
        </div>
      );

    case 'graphic-marketing-design':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#1C1610] via-[#101426] to-[#080C18] border border-white/[0.06] flex items-center justify-center p-3 select-none">
          <div className="relative flex items-center justify-center group-hover:scale-[1.03] transition-transform duration-500">
            <div className="w-20 h-24 rounded-lg bg-[#101426] border border-white/15 -rotate-6 translate-x-2 shadow-xl p-2 flex flex-col justify-between">
              <div className="w-5 h-5 rounded-full bg-amber-400/30 border border-amber-400/50" />
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded bg-white/60" />
                <div className="h-1 w-2/3 rounded bg-white/25" />
              </div>
            </div>
            <div className="relative z-10 w-24 h-24 rounded-lg bg-gradient-to-br from-amber-500/20 via-[#0E1324] to-[#080C18] border border-amber-400/45 rotate-3 -translate-x-2 shadow-2xl p-2.5 flex flex-col justify-between">
              <span className="text-[8px] font-mono text-amber-300 uppercase">EDITORIAL</span>
              <span className="font-display text-xs font-bold text-white leading-tight">
                Posters &amp; Socials
              </span>
            </div>
          </div>
        </div>
      );

    case 'website-app-ui-ux':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#1A1610] via-[#101426] to-[#080C18] border border-white/[0.06] p-3.5 flex items-center justify-center select-none">
          <div className="w-full h-full grid grid-cols-2 gap-2.5 group-hover:scale-[1.02] transition-transform duration-500">
            {/* Wireframe Artboard */}
            <div className="rounded-lg bg-[#080C18]/90 border border-dashed border-white/20 p-2 flex flex-col gap-1.5">
              <span className="text-[7px] font-mono text-slate-500">WIREFRAME</span>
              <div className="h-2 w-2/3 rounded bg-white/15" />
              <div className="flex-1 rounded border border-dashed border-white/15" />
            </div>
            {/* High-Fidelity UI Artboard */}
            <div className="rounded-lg bg-[#080C18] border border-amber-400/45 p-2 flex flex-col gap-1.5 shadow-lg">
              <span className="text-[7px] font-mono text-amber-300">PROTOTYPE</span>
              <div className="h-2 w-3/4 rounded bg-gradient-to-r from-amber-300 to-amber-500" />
              <div className="flex-1 rounded bg-gradient-to-br from-amber-500/20 to-[#4263EB]/20 border border-white/10" />
            </div>
          </div>
        </div>
      );

    case '3d-digital-design':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#1C1610] via-[#101426] to-[#080C18] border border-white/[0.06] flex items-center justify-center select-none">
          <div className="absolute w-28 h-28 rounded-full bg-amber-500/20 blur-2xl" />
          <svg
            viewBox="0 0 160 100"
            className="w-36 h-24 relative z-10 group-hover:scale-110 transition-transform duration-500"
            fill="none"
          >
            <polygon points="80,10 124,32 80,54 36,32" fill="rgba(251,191,36,0.28)" stroke="#FBBF24" strokeWidth="1.2" />
            <polygon points="36,32 80,54 80,92 36,70" fill="rgba(66,99,235,0.22)" stroke="rgba(251,191,36,0.55)" strokeWidth="1.2" />
            <polygon points="124,32 80,54 80,92 124,70" fill="rgba(16,20,38,0.85)" stroke="rgba(251,191,36,0.55)" strokeWidth="1.2" />
          </svg>
        </div>
      );

    /* ==================== 05. DEVOPS & CLOUD SOLUTIONS ==================== */

    case 'cloud-infrastructure-hosting':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0B1926] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-center select-none">
          <div className="w-full max-w-[210px] space-y-2 group-hover:scale-[1.03] transition-transform duration-500">
            {['COMPUTE NODE 01', 'MANAGED DB 02', 'EDGE STORAGE 03'].map((blade, i) => (
              <div
                key={blade}
                className="px-3 py-1.5 rounded-lg bg-[#080C18]/95 border border-[#00DDEB]/30 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Server className="w-3 h-3 text-[#00DDEB]" />
                  <span className="text-[8px] font-mono text-slate-200">{blade}</span>
                </div>
                <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-[#00DDEB]' : 'bg-emerald-400'}`} />
              </div>
            ))}
          </div>
        </div>
      );

    case 'devops-deployment':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0B1726] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-center select-none">
          <div className="relative w-full max-w-[240px] flex items-center justify-between group-hover:scale-[1.03] transition-transform duration-500">
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-[#4263EB] via-[#00DDEB] to-emerald-400" />
            {['BUILD', 'TEST', 'DEPLOY'].map((stage) => (
              <div
                key={stage}
                className="relative z-10 flex flex-col items-center gap-1"
              >
                <div className="w-8 h-8 rounded-full bg-[#080C18] border border-[#00DDEB]/60 flex items-center justify-center text-[#00DDEB] shadow-lg">
                  {stage === 'BUILD' ? <GitBranch className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                </div>
                <span className="text-[8px] font-mono text-slate-300">{stage}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'containerization-infrastructure':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0A1826] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-center select-none">
          <div className="grid grid-cols-3 gap-2 w-full max-w-[215px] group-hover:scale-[1.03] transition-transform duration-500">
            {['APP', 'API', 'WORKER', 'CACHE', 'QUEUE', 'PROXY'].map((pod) => (
              <div
                key={pod}
                className="py-2 px-1.5 rounded-lg bg-[#080C18]/95 border border-[#4263EB]/40 flex flex-col items-center gap-1"
              >
                <Box className="w-3 h-3 text-[#00DDEB]" />
                <span className="text-[7px] font-mono text-slate-300">{pod}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'security-monitoring-reliability':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0A1926] via-[#101426] to-[#080C18] border border-white/[0.06] p-3.5 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#00DDEB]/15 border border-[#00DDEB]/35 text-[8px] font-mono text-[#00DDEB]">
              <ShieldCheck className="w-2.5 h-2.5" /> SSL · BACKUPS
            </span>
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <svg
            viewBox="0 0 240 56"
            className="w-full h-14 group-hover:scale-[1.02] transition-transform duration-500"
            fill="none"
          >
            <path
              d="M0 42 L32 36 L64 40 L96 22 L128 28 L160 16 L192 20 L240 10"
              stroke="#00DDEB"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M0 42 L32 36 L64 40 L96 22 L128 28 L160 16 L192 20 L240 10 L240 56 L0 56 Z"
              fill="rgba(0,221,235,0.1)"
            />
          </svg>
        </div>
      );

    case 'cloud-optimization-scaling':
      return (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-[#0B1726] via-[#101426] to-[#080C18] border border-white/[0.06] p-4 flex items-center justify-center select-none">
          <div className="flex items-end gap-2 h-20 w-full max-w-[200px] group-hover:scale-[1.03] transition-transform duration-500">
            {[
              { label: '1x', h: '34%', active: false },
              { label: '2x', h: '52%', active: false },
              { label: '4x', h: '72%', active: false },
              { label: 'AUTO', h: '96%', active: true },
            ].map((bar) => (
              <div key={bar.label} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
                <div
                  style={{ height: bar.h }}
                  className={`w-full rounded-t-lg border ${
                    bar.active
                      ? 'bg-gradient-to-t from-[#4263EB]/60 to-[#00DDEB]/80 border-[#00DDEB]/60'
                      : 'bg-white/[0.05] border-white/10'
                  }`}
                />
                <span className={`text-[8px] font-mono ${bar.active ? 'text-[#00DDEB]' : 'text-slate-500'}`}>
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
});

ServiceOfferingVisual.displayName = 'ServiceOfferingVisual';
