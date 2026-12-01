import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  MotionValue,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ServicePillar } from '../../data/servicesData';
import { usePublishedServices } from '../../hooks/useServices';
import { mergeServicesCatalog } from '../../services/servicesCatalog';

/**
 * Individual Motion Card in the Scroll-Pinned Stacking Deck.
 * Dynamically supports all 5 pillars with smooth GPU-composited transforms.
 * Memoized so active-pill state updates never re-render cards mid-transition.
 */
const MotionServiceCard = React.memo<{
  pillar: ServicePillar;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  onExplorePillar?: (pillarId: string) => void;
}>(({ pillar, index, total, scrollYProgress, onExplorePillar }) => {
  const transitions = Math.max(1, total - 1);
  const step = 0.84 / transitions;
  const enterDuration = step * 0.65;

  // Build smooth keyframe stops dynamically for N cards
  const yInputs: number[] = [0];
  const yOutputs: string[] = [index === 0 ? '0%' : '112%'];
  const scaleInputs: number[] = [0];
  const scaleOutputs: number[] = [index === 0 ? 1.0 : 0.98];
  const dimInputs: number[] = [0];
  const dimOutputs: number[] = [0];

  if (index > 0) {
    const enterStart = (index - 1) * step + step * 0.35;
    const enterEnd = enterStart + enterDuration;
    yInputs.push(enterStart, enterEnd);
    yOutputs.push('112%', '0%');
    scaleInputs.push(enterStart, enterEnd);
    scaleOutputs.push(0.98, 1.0);
    dimInputs.push(enterEnd);
    dimOutputs.push(0);
  }

  // Push-back stops as subsequent cards cover this one
  let depth = 0;
  for (let next = index + 1; next < total; next++) {
    depth += 1;
    const coverStart = (next - 1) * step + step * 0.35;
    const coverEnd = coverStart + enterDuration;
    const yOffset = `${-(depth * 2.6).toFixed(1)}%`;
    const scaleVal = Math.max(0.84, Number((1 - depth * 0.045).toFixed(3)));
    const dimVal = Math.min(0.72, Number((depth * 0.32).toFixed(2)));

    yInputs.push(coverStart, coverEnd);
    yOutputs.push(yOutputs[yOutputs.length - 1], yOffset);
    scaleInputs.push(coverStart, coverEnd);
    scaleOutputs.push(scaleOutputs[scaleOutputs.length - 1], scaleVal);
    dimInputs.push(coverStart, coverEnd);
    dimOutputs.push(dimOutputs[dimOutputs.length - 1], dimVal);
  }

  // Ensure strictly monotonic inputs ending at 1.0
  if (yInputs[yInputs.length - 1] < 1) {
    yInputs.push(1);
    yOutputs.push(yOutputs[yOutputs.length - 1]);
  }
  if (scaleInputs[scaleInputs.length - 1] < 1) {
    scaleInputs.push(1);
    scaleOutputs.push(scaleOutputs[scaleOutputs.length - 1]);
  }
  if (dimInputs[dimInputs.length - 1] < 1) {
    dimInputs.push(1);
    dimOutputs.push(dimOutputs[dimOutputs.length - 1]);
  }

  const y = useTransform(scrollYProgress, yInputs, yOutputs);
  const scale = useTransform(scrollYProgress, scaleInputs, scaleOutputs);
  const dimOpacity = useTransform(scrollYProgress, dimInputs, dimOutputs);

  const fadeStart = index === 0 ? 0 : Math.max(0, (index - 1) * step + step * 0.28);
  const fadeEnd = index === 0 ? 1 : Math.min(1, fadeStart + enterDuration * 0.55);
  const cardOpacity = useTransform(
    scrollYProgress,
    [fadeStart, fadeEnd],
    index === 0 ? [1, 1] : [0.5, 1]
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity: cardOpacity,
        zIndex: 10 + index * 10,
        transformOrigin: 'top center',
        willChange: 'transform',
        backfaceVisibility: 'hidden',
        contain: 'layout paint',
      }}
      className={`absolute inset-0 w-full h-full rounded-[24px] sm:rounded-[30px] border ${pillar.accent.border} bg-gradient-to-br ${pillar.accent.cardGradient} overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]`}
    >
      {/* Subtle Top Accent Light Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-10 h-px opacity-75"
        style={{
          background: `linear-gradient(90deg, transparent, ${pillar.accent.hex}, transparent)`,
        }}
      />

      {/* Push-back dimmer overlay when a newer card covers this one */}
      <motion.div
        style={{ opacity: dimOpacity }}
        className="absolute inset-0 bg-[#080C18] rounded-[24px] sm:rounded-[30px] pointer-events-none z-30"
      />

      {/* Card Content Grid */}
      <div className="relative z-10 w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center p-5 sm:p-7 lg:p-9">
        {/* Left Column: Pillar Details & Navigation */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full py-0.5">
          <div>
            {/* Top Row: Pillar Number */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span
                  className={`text-xl sm:text-2xl font-mono font-bold tracking-tight ${pillar.accent.text}`}
                >
                  {pillar.number}
                </span>
                <span className="h-px w-8 bg-white/15" />
                <span className="text-xs font-mono text-slate-400">
                  {pillar.subcategories.length} Specialties
                </span>
              </div>
              <span className={`w-2 h-2 rounded-full ${pillar.accent.dot}`} />
            </div>

            {/* Pillar Title */}
            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-white mb-2.5 leading-[1.12]">
              {pillar.title}
            </h3>

            {/* Introductory Description */}
            <p className="text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-300 max-w-xl font-normal">
              {pillar.intro}
            </p>
          </div>

          {/* Subcategory Pills — click any service to jump straight to Contact with Subject pre-filled */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 my-3">
            {pillar.subcategories.map((sub) => (
              <Link
                key={sub.id}
                to={`/contact?subject=${encodeURIComponent(sub.name)}`}
                state={{ subject: sub.name }}
                className="text-[11px] sm:text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-200 hover:bg-white/[0.1] hover:border-[#00DDEB]/50 hover:text-white transition-colors"
              >
                {sub.name}
              </Link>
            ))}
          </div>

          {/* Bottom Row: Positioning Statement & Link to Services Pillar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3.5 border-t border-white/10">
            <p className="text-xs sm:text-sm font-sans text-slate-400 italic max-w-md">
              &ldquo;{pillar.positioning}&rdquo;
            </p>

            {onExplorePillar ? (
              <button
                type="button"
                onClick={() => onExplorePillar(pillar.id)}
                className={`shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-200 group cursor-pointer ${pillar.accent.buttonBg}`}
              >
                <span>Explore Pillar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ) : (
              <Link
                to={`/services/${pillar.id}`}
                className={`shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-200 group ${pillar.accent.buttonBg}`}
              >
                <span>Explore Pillar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}
          </div>
        </div>

        {/* Right Column: Full Uncropped Bespoke 3D Category Visual (Desktop) */}
        <div className="hidden lg:flex lg:col-span-5 h-full items-center justify-center relative">
          <div
            className={`group/img relative w-full h-full max-h-[360px] rounded-[20px] overflow-hidden border ${pillar.accent.border} bg-[#080C18] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)] flex items-center justify-center`}
          >
            <img
              src={pillar.heroImage}
              alt={pillar.heroImageAlt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full h-full object-contain object-center group-hover/img:scale-[1.03] transition-transform duration-700 ease-out motion-reduce:transition-none"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
});

MotionServiceCard.displayName = 'MotionServiceCard';

export interface HomeServicesSectionProps {
  sectionId?: string;
  onExplorePillar?: (pillarId: string) => void;
}

/**
 * Inner scroll-pinned deck component.
 * Mounted ONLY after the services catalogue has resolved with at least one visible pillar,
 * guaranteeing `containerRef.current` is attached to the 450vh `<section>` on initial mount
 * so Framer Motion's `useScroll({ target: containerRef })` always binds its scroll listener
 * (even on a cold hard-load of `/` or `/services` when TanStack Query starts in `isLoading`).
 */
const HomeServicesDeck: React.FC<{
  sectionId: string;
  pillars: ServicePillar[];
  onExplorePillar?: (pillarId: string) => void;
}> = ({ sectionId, pillars, onExplorePillar }) => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Fluid physical spring turns discrete mouse-wheel ticks into silky 60/120fps card glides
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const activeProgress = shouldReduceMotion ? scrollYProgress : smoothProgress;

  const totalCards = pillars.length;
  const step = 0.84 / Math.max(1, totalCards - 1);

  useMotionValueEvent(activeProgress, 'change', (latest) => {
    let next = 0;
    for (let i = 1; i < totalCards; i++) {
      const midpoint = (i - 1) * step + step * 0.65;
      if (latest >= midpoint) {
        next = i;
      }
    }
    setActiveCardIndex((prev) => (prev === next ? prev : next));
  });

  const handleJumpToCard = (targetIndex: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const totalScroll = containerRef.current.offsetHeight - window.innerHeight;
    const fraction =
      targetIndex === 0
        ? 0.03
        : targetIndex === totalCards - 1
          ? 0.94
          : Math.min(0.92, targetIndex * step + step * 0.12);
    const targetScrollY = containerTop + totalScroll * fraction;

    window.scrollTo({
      top: targetScrollY,
      behavior: 'smooth',
    });
  };

  const activePillar = pillars[Math.min(activeCardIndex, Math.max(0, pillars.length - 1))];

  return (
    <section
      ref={containerRef}
      id={sectionId}
      className="relative w-full h-[450vh] bg-[#080C18] border-b border-white/[0.07] text-left"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden px-5 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-6 sm:pb-8">
        {/* Subtle Ambient Aura tinted gently to active pillar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-0 w-[560px] h-[380px] rounded-full blur-[150px] opacity-25 transition-colors duration-700 -z-10"
          style={{ background: activePillar.accent.glow }}
        />

        {/* ================= KEPT EDITORIAL SECTION INTRODUCTION ================= */}
        <div className="max-w-[1240px] w-full mx-auto shrink-0 z-50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 items-end mb-4 sm:mb-5">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500 block mb-1.5">
                WHAT WE DO
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.45rem] font-bold tracking-[-0.035em] text-white leading-[1.06]">
                Everything you need to{' '}
                <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                  build, launch, and grow.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-0.5">
              <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg font-normal">
                From the first concept to the finished product, explore the capabilities that bring your ideas to life.
              </p>
            </div>
          </div>

          {/* Interactive 01-05 Card Stack Navigator */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 bg-[#101426]/95 border border-white/10 rounded-full p-1.5 shadow-xl w-fit mx-auto mb-4 sm:mb-5">
            {pillars.map((pillar, idx) => {
              const isActive = activeCardIndex === idx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleJumpToCard(idx)}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#00DDEB] text-[#080C18] font-bold shadow-[0_0_20px_rgba(0,221,235,0.3)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <span>{pillar.number}</span>
                  <span className="hidden sm:inline text-[11px] opacity-90">
                    {pillar.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Animated Card Stacking Viewport */}
        <div className="relative w-full max-w-[1240px] mx-auto flex-1 min-h-0 max-h-[430px] sm:max-h-[460px] lg:max-h-[470px] my-auto">
          {pillars.map((pillar, index) => (
            <MotionServiceCard
              key={pillar.id}
              pillar={pillar}
              index={index}
              total={totalCards}
              scrollYProgress={activeProgress}
              onExplorePillar={onExplorePillar}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * HomeServicesSection — Editorial Header + Scroll-Pinned 5-Pillar Stacking Deck.
 * Shared between Homepage and ServicesPage.
 */
export const HomeServicesSection: React.FC<HomeServicesSectionProps> = ({
  sectionId = 'services',
  onExplorePillar,
}) => {
  const {
    data: catalogData,
    isLoading,
    isError,
    error,
  } = usePublishedServices();
  const { pillars, isEmpty } = useMemo(
    () =>
      mergeServicesCatalog(catalogData?.services ?? [], {
        initialized: catalogData?.initialized ?? false,
      }),
    [catalogData]
  );

  if (isLoading || isError || isEmpty || pillars.length === 0) {
    return (
      <section
        id={sectionId}
        className="relative w-full min-h-[70vh] flex flex-col justify-center py-20 bg-[#080C18] border-b border-white/[0.07] text-left px-5 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1240px] w-full mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500 block mb-1.5">
                WHAT WE DO
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.45rem] font-bold tracking-[-0.035em] text-white leading-[1.06]">
                Everything you need to{' '}
                <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                  build, launch, and grow.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-0.5">
              <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg font-normal">
                From the first concept to the finished product, explore the capabilities that bring your ideas to life.
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="rounded-[24px] bg-[#101426]/70 border border-white/[0.08] p-10 h-[360px] animate-pulse" />
          ) : isError ? (
            <div className="rounded-[24px] bg-[#101426]/70 border border-red-500/30 p-10 text-center max-w-2xl mx-auto">
              <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-2">
                Services Temporarily Unavailable
              </p>
              <p className="text-sm text-slate-300">
                {error instanceof Error ? error.message : 'Unable to load services catalogue right now.'}
              </p>
            </div>
          ) : (
            <div className="rounded-[24px] bg-[#101426]/70 border border-white/10 p-10 text-center max-w-2xl mx-auto">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00DDEB] mb-2">
                Services Catalogue Updating
              </p>
              <p className="text-sm text-slate-300 mb-5">
                Our service offerings are currently being updated. Reach out directly to discuss your project.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00DDEB] text-[#080C18] font-mono text-xs uppercase tracking-wider font-bold"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <HomeServicesDeck
      sectionId={sectionId}
      pillars={pillars}
      onExplorePillar={onExplorePillar}
    />
  );
};

export default HomeServicesSection;
