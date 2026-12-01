import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WORLD_LAND_PATH } from '../../data/worldMapPaths';

/**
 * Exact Equirectangular coordinates on the 1000x460 Natural Earth 110m projection
 * (lat 82N -> 58S, lon -180 -> 180):
 * x = ((lon + 180) / 360) * 1000
 * y = ((82 - lat) / 140) * 460
 */
const KARACHI = { x: 686.1, y: 187.7 };

// Delicate international collaboration arcs radiating from Karachi across global regions
// (Representing remote reach — no fabricated offices, hubs, or latency claims)
const COLLABORATION_ARCS = [
  { id: 'americas-east', d: `M ${KARACHI.x} ${KARACHI.y} Q 490 62 294.4 135.7`, endX: 294.4, endY: 135.7, delay: 0.15 },
  { id: 'americas-west', d: `M ${KARACHI.x} ${KARACHI.y} Q 420 26 168.0 156.0`, endX: 168.0, endY: 156.0, delay: 0.3 },
  { id: 'europe', d: `M ${KARACHI.x} ${KARACHI.y} Q 596 105 506.4 109.1`, endX: 506.4, endY: 109.1, delay: 0.1 },
  { id: 'east-asia', d: `M ${KARACHI.x} ${KARACHI.y} Q 795 112 888.1 152.1`, endX: 888.1, endY: 152.1, delay: 0.25 },
  { id: 'oceania', d: `M ${KARACHI.x} ${KARACHI.y} Q 832 252 920.0 380.8`, endX: 920.0, endY: 380.8, delay: 0.35 },
];

const STUDIO_REACH_DETAILS = [
  {
    label: 'BASED IN',
    value: 'Karachi, Pakistan',
    note: 'Home to our core design and engineering studio.',
  },
  {
    label: 'COLLABORATION',
    value: 'Remote-friendly',
    note: 'Structured around clear milestones and async clarity.',
  },
  {
    label: 'REACH',
    value: 'Beyond borders',
    note: 'Working seamlessly with clients across time zones.',
  },
  {
    label: 'APPROACH',
    value: 'Direct & collaborative',
    note: 'Work directly with the people building your product.',
  },
];

/**
 * HomeImpactSection — Redesigned Global Reach Statement
 * Elegant, understated editorial section communicating PsyCodes Studio's
 * Karachi headquarters and international remote collaboration reach.
 */
export const HomeImpactSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isHqHovered, setIsHqHovered] = useState(false);

  return (
    <section
      id="impact"
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#080C18] border-b border-white/[0.07] overflow-hidden text-left"
    >
      {/* Subtle Atmospheric Studio Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-gradient-to-tr from-[#4263EB]/14 via-[#00DDEB]/8 to-[#7957D5]/12 blur-[140px] -z-10"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 w-full">
        {/* ================= A. EDITORIAL SECTION INTRODUCTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 block mb-4">
              OUR REACH
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.06] text-white">
              Built in Karachi.{' '}
              <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                Ready for anywhere.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="font-sans text-base sm:text-lg text-slate-400 leading-relaxed max-w-lg font-normal">
              Based in Pakistan, we collaborate remotely with ambitious businesses, founders, and creators to bring digital products to life.
            </p>
          </div>
        </div>

        {/* ================= B. GLOBAL PRESENCE VISUALIZATION ================= */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full mb-14 sm:mb-16"
        >
          {/* Open, Seamless Atmospheric Map Stage (No heavy dashboard box) */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] lg:aspect-[2.18/1] flex items-center justify-center">
            {/* Soft radial backlight focused around Karachi */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[24%] top-[32%] w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[#00DDEB]/10 blur-[90px]"
            />

            <svg
              viewBox="0 0 1000 460"
              role="img"
              aria-label="World map highlighting PsyCodes Studio headquarters in Karachi, Pakistan with international collaboration arcs"
              className="w-full h-full overflow-visible select-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="landFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#141C35" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#0E1428" stopOpacity="0.9" />
                </linearGradient>

                <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4263EB" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#00DDEB" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#00DDEB" stopOpacity="0.15" />
                </linearGradient>

                <radialGradient id="karachiGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00DDEB" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#4263EB" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#4263EB" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Subtle Geographic Latitude & Longitude Graticule Lines */}
              <g stroke="rgba(255,255,255,0.045)" strokeWidth="0.6">
                {[92, 184, 276, 368].map((y) => (
                  <line key={`lat-${y}`} x1="0" y1={y} x2="1000" y2={y} />
                ))}
                {[166, 333, 500, 666, 833].map((x) => (
                  <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2="460" />
                ))}
              </g>

              {/* Authentic Natural Earth 110m World Coastlines */}
              <path
                d={WORLD_LAND_PATH}
                fill="url(#landFill)"
                stroke="rgba(109, 139, 255, 0.24)"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />

              {/* Delicate International Collaboration Paths Radiating from Karachi */}
              <g>
                {COLLABORATION_ARCS.map((arc) => (
                  <g key={arc.id}>
                    {/* Soft static guide path */}
                    <path
                      d={arc.d}
                      stroke="rgba(66, 99, 235, 0.18)"
                      strokeWidth="0.9"
                      strokeDasharray="3 5"
                    />
                    {/* Illuminated arc reveal */}
                    <motion.path
                      d={arc.d}
                      stroke="url(#arcGradient)"
                      strokeWidth={isHqHovered ? '1.5' : '1.15'}
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? { pathLength: 1, opacity: 0.75 } : { pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: isHqHovered ? 0.95 : 0.7 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 1.5,
                        delay: arc.delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                    {/* Subtle distant endpoint dot */}
                    <circle
                      cx={arc.endX}
                      cy={arc.endY}
                      r="2.2"
                      fill="#6D8BFF"
                      fillOpacity={isHqHovered ? 0.9 : 0.55}
                    />
                  </g>
                ))}
              </g>

              {/* Primary Location Marker — Karachi, Pakistan */}
              <g
                onMouseEnter={() => setIsHqHovered(true)}
                onMouseLeave={() => setIsHqHovered(false)}
                className="cursor-pointer"
              >
                {/* Soft Ambient Illumination Halo */}
                <circle cx={KARACHI.x} cy={KARACHI.y} r="32" fill="url(#karachiGlow)" />

                {/* Restrained Outer Precision Ring */}
                <motion.circle
                  cx={KARACHI.x}
                  cy={KARACHI.y}
                  r="11"
                  stroke="#00DDEB"
                  strokeWidth="1"
                  strokeOpacity="0.45"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [1, 1.35, 1], opacity: [0.5, 0.15, 0.5] }
                  }
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: `${KARACHI.x}px ${KARACHI.y}px` }}
                />

                {/* Core Karachi Pin */}
                <circle
                  cx={KARACHI.x}
                  cy={KARACHI.y}
                  r="4.2"
                  fill="#00DDEB"
                />
                <circle
                  cx={KARACHI.x}
                  cy={KARACHI.y}
                  r="1.8"
                  fill="#080C18"
                />
              </g>
            </svg>

            {/* Primary Headquarters Callout — Anchored cleanly on Desktop, tucked below on Mobile */}
            <div
              onMouseEnter={() => setIsHqHovered(true)}
              onMouseLeave={() => setIsHqHovered(false)}
              className="hidden sm:flex items-center gap-3.5 absolute bottom-4 left-4 lg:bottom-6 lg:left-6 px-4 py-3 rounded-2xl bg-[#101426]/90 border border-white/10 hover:border-[#00DDEB]/45 transition-colors duration-300 shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00DDEB] shadow-[0_0_12px_rgba(0,221,235,0.8)]" />
              </span>
              <div className="leading-tight">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00DDEB]">
                  KARACHI, PAKISTAN
                </div>
                <div className="font-sans text-xs text-slate-300 mt-0.5">
                  PsyCodes Studio Headquarters
                </div>
              </div>
            </div>
          </div>

          {/* Mobile HQ Label */}
          <div className="sm:hidden mt-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#101426]/85 border border-white/10 w-fit">
            <span className="w-2 h-2 rounded-full bg-[#00DDEB] shrink-0" />
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#00DDEB]">
                KARACHI, PAKISTAN
              </div>
              <div className="font-sans text-xs text-slate-300 mt-0.5">
                PsyCodes Studio Headquarters
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= C. UNDERSTATED EDITORIAL INFORMATION STRIP ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pt-10 border-t border-white/[0.08]">
          {STUDIO_REACH_DETAILS.map((item) => (
            <div key={item.label} className="group flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 group-hover:text-[#00DDEB] transition-colors">
                {item.label}
              </span>
              <div className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight">
                {item.value}
              </div>
              <p className="font-sans text-sm text-slate-400 leading-relaxed">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeImpactSection;
