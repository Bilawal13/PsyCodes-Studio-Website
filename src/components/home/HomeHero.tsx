import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

const HERO_CAPABILITIES = [
  'WEB & SOFTWARE',
  'MOBILE APPLICATIONS',
  'AI & AUTOMATION',
  'GAMES & INTERACTIVE',
];

/**
 * HomeHero — Creative Technology Studio Hero
 * Balanced two-column editorial composition preserving the official PsyCodes emblem
 * as a refined dimensional centerpiece with a minimal typographic capabilities strip.
 */
export const HomeHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Normalized cursor coordinates (-1 to 1) for desktop-only subtle tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 110, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Restrained, natural parallax & 3D tilt (never aggressively chasing the cursor)
  const translateX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const translateY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [-1, 1], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !heroRef.current) return;
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const rect = heroRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const yPct = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-10 sm:pb-12 bg-[#080C18] border-b border-white/[0.07] overflow-hidden"
    >
      {/* Refined Dark Studio Gradient Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_72%_46%,rgba(16,20,38,0.95)_0%,rgba(8,12,24,0)_70%)] -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
      />

      {/* Main Two-Column Hero Stage */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 w-full my-auto py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ================= LEFT COLUMN: BRAND MESSAGE ================= */}
          <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-7 text-left">
            {/* Understated Studio Eyebrow */}
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-slate-400"
            >
              PSYCODES STUDIO
            </motion.span>

            {/* Primary Expressive Headline */}
            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[1.04] max-w-2xl"
            >
              <span className="block bg-gradient-to-b from-white via-white to-white/80 bg-clip-text text-transparent">
                Ideas deserve
              </span>
              <span className="block bg-gradient-to-r from-[#00DDEB] via-[#5C88F6] to-[#4263EB] bg-clip-text text-transparent pb-1">
                more than just code.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-base sm:text-lg lg:text-[1.15rem] text-slate-400 max-w-xl leading-relaxed font-normal"
            >
              We design, build, and bring digital products to life — from websites and applications to AI-powered solutions and interactive experiences.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#080C18] font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 shadow-[0_10px_30px_rgba(255,255,255,0.1)] group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                to="/lab"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/12 hover:border-white/25 text-slate-200 hover:text-white font-mono text-xs uppercase tracking-wider font-medium transition-colors duration-200"
              >
                <span>Explore Our Work</span>
              </Link>
            </motion.div>
          </div>

          {/* ================= RIGHT COLUMN: PRESERVED PSYCODES EMBLEM ================= */}
          <div className="lg:col-span-5 flex items-center justify-center relative select-none py-4 lg:py-0">
            {/* Controlled Cyan Core Illumination */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#00DDEB]/[0.11] blur-[80px] -z-10"
            />
            {/* Restrained Muted Violet Secondary Rim Light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-64 h-64 sm:w-80 sm:h-80 translate-x-6 translate-y-6 rounded-full bg-[#7957D5]/[0.09] blur-[95px] -z-10"
            />

            {/* Dimensional Brand Emblem Presentation */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      x: translateX,
                      y: translateY,
                      rotateX,
                      rotateY,
                      transformPerspective: 1100,
                    }
              }
              className="relative flex items-center justify-center will-change-transform"
            >
              <div className={shouldReduceMotion ? '' : 'animate-float-slow'}>
                <img
                  src="/assets/logo/psycodes_hero_logo_hd.png"
                  alt="PsyCodes Studio Emblem"
                  decoding="async"
                  className="w-64 sm:w-80 md:w-96 lg:w-[430px] max-w-full aspect-square object-contain drop-shadow-[0_24px_48px_rgba(0,221,235,0.22)]"
                  draggable={false}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ================= MINIMAL BOTTOM CAPABILITIES STRIP ================= */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 w-full pt-6"
      >
        <div className="pt-6 border-t border-white/[0.08] grid grid-cols-2 lg:flex lg:items-center lg:justify-between gap-y-3 gap-x-6">
          {HERO_CAPABILITIES.map((capability, idx) => (
            <React.Fragment key={capability}>
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-slate-400 uppercase">
                {capability}
              </span>
              {idx < HERO_CAPABILITIES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:inline-block h-3 w-px bg-white/15"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HomeHero;
