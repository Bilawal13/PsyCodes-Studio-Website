import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_PILLARS } from '../../data/servicesData';

export interface HomeServicesSectionProps {
  sectionId?: string;
  onExplorePillar?: (pillarId: string) => void;
}

/**
 * HomeServicesSection — Full-Viewport Visual Service Discovery Experience
 * Compact, single-screen 5-pillar showcase shared between Homepage and ServicesPage.
 */
export const HomeServicesSection: React.FC<HomeServicesSectionProps> = ({
  sectionId = 'services',
  onExplorePillar,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const activePillar = SERVICE_PILLARS[activeIndex];

  return (
    <section
      id={sectionId}
      className="relative w-full min-h-screen flex flex-col justify-center py-14 sm:py-16 lg:py-20 bg-[#080C18] border-b border-white/[0.07] text-left overflow-hidden"
    >
      {/* Subtle Ambient Aura tinted gently to active pillar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[560px] h-[380px] rounded-full blur-[150px] opacity-30 transition-colors duration-700 -z-10"
        style={{ background: activePillar.accent.glow }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 w-full my-auto">
        {/* ================= SECTION INTRODUCTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end mb-7 sm:mb-9">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500 block mb-2.5">
              WHAT WE DO
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.035em] text-white leading-[1.06]">
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                build, launch, and grow.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-0.5">
            <p className="font-sans text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg font-normal">
              From the first concept to the finished product, explore the capabilities that bring your ideas to life.
            </p>
          </div>
        </div>

        {/* ================= MOBILE / TABLET PILLAR TABS ================= */}
        <div
          role="tablist"
          aria-label="Service Categories"
          className="flex lg:hidden items-center gap-2 overflow-x-auto scrollbar-none pb-3 mb-4"
        >
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pillar.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer border ${
                  isActive
                    ? 'bg-[#00DDEB] text-[#080C18] border-[#00DDEB] font-bold'
                    : 'bg-[#101426]/80 text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                <span>{pillar.number}</span>
                <span>{pillar.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* ================= INTERACTIVE 5-PILLAR DISCOVERY STAGE ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:h-[550px]">
          {/* Desktop Left Rail: Compact 5-Pillar Selector */}
          <div
            role="tablist"
            aria-label="Service Categories"
            className="hidden lg:flex lg:col-span-4 lg:h-full flex-col justify-between divide-y divide-white/[0.07] border-y border-white/[0.07]"
          >
            {SERVICE_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex-1 flex flex-col justify-center text-left py-3.5 pl-4 pr-3 transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white/[0.03]'
                      : 'hover:bg-white/[0.015]'
                  }`}
                >
                  {/* Active Left Indicator Rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2.5 bottom-2.5 w-[2px] rounded-full transition-opacity duration-300 ${
                      isActive ? 'opacity-100 bg-[#00DDEB]' : 'opacity-0 bg-white/20 group-hover:opacity-40'
                    }`}
                  />

                  <div className="flex items-baseline justify-between gap-2.5">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mono text-xs font-bold transition-colors ${
                          isActive ? 'text-[#00DDEB]' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <span
                        className={`font-display text-base font-bold tracking-tight transition-colors ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'text-[#00DDEB] translate-x-0 opacity-100'
                          : 'text-slate-600 -translate-x-1 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                      }`}
                    />
                  </div>

                  <p
                    className={`font-sans text-[11px] mt-1 pl-6 leading-snug transition-colors line-clamp-1 ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {pillar.outcomeStatement}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Showcase Stage: Fixed-Height Single-Screen Card (Zero resize across pillars) */}
          <div className="lg:col-span-8 lg:h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-[24px] bg-gradient-to-br from-[#101426] via-[#0D1325] to-[#080C18] border border-white/[0.09] overflow-hidden shadow-[0_24px_65px_-20px_rgba(0,0,0,0.85)] flex flex-col"
              >
                {/* Full Uncropped Bespoke 3D Category Visual */}
                <div className="relative w-full h-48 sm:h-56 lg:h-[240px] bg-[#080C18] overflow-hidden group/visual border-b border-white/[0.07] shrink-0 flex items-center justify-center">
                  <img
                    src={activePillar.heroImage}
                    alt={activePillar.heroImageAlt}
                    decoding="async"
                    className="w-full h-full object-contain object-center group-hover/visual:scale-[1.03] transition-transform duration-700 ease-out motion-reduce:transition-none"
                  />
                </div>

                {/* Compact Showcase Body */}
                <div className="p-5 sm:p-6 lg:p-6 flex flex-col justify-between flex-1 gap-3">
                  {/* Category Identity & Outcome */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2.5">
                      <span className={`font-mono text-xs font-bold ${activePillar.accent.text}`}>
                        {activePillar.number}
                      </span>
                      <span className="h-px w-6 bg-white/15" />
                      <span className="font-mono text-[11px] text-slate-400 truncate">
                        {activePillar.outcomeStatement}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-[-0.025em] leading-tight">
                      {activePillar.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl line-clamp-2">
                      {activePillar.overview}
                    </p>
                  </div>

                  {/* Practical Examples Grid (Fixed min-height so 4, 5, and 6 items never shift card size) */}
                  <div className="pt-3 border-t border-white/[0.08] lg:min-h-[96px] flex items-start">
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1">
                      {activePillar.offerings.map((offering) => {
                        const subject = `${activePillar.title} — ${offering.title}`;
                        return (
                          <Link
                            key={offering.id}
                            to={`/contact?subject=${encodeURIComponent(subject)}`}
                            state={{ subject }}
                            className="group/item flex items-center justify-between gap-2 py-1 px-2 -mx-2 rounded-md hover:bg-white/[0.04] transition-colors"
                          >
                            <span className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-200 group-hover/item:text-white transition-colors">
                              <Check className="w-3.5 h-3.5 text-[#00DDEB] shrink-0" />
                              <span>{offering.title}</span>
                            </span>
                            <ArrowRight className="w-3 h-3 text-[#00DDEB] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all shrink-0" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dual Navigation Paths */}
                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {onExplorePillar ? (
                        <button
                          type="button"
                          onClick={() => onExplorePillar(activePillar.id)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono text-[11px] uppercase tracking-wider font-bold transition-colors group cursor-pointer"
                        >
                          <span>Explore {activePillar.shortName}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      ) : (
                        <Link
                          to={`/services/${activePillar.id}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono text-[11px] uppercase tracking-wider font-bold transition-colors group"
                        >
                          <span>Explore {activePillar.shortName}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      )}

                      <Link
                        to={`/contact?subject=${encodeURIComponent(activePillar.title)}`}
                        state={{ subject: activePillar.title }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/12 hover:border-[#00DDEB]/45 text-white font-mono text-[11px] uppercase tracking-wider font-medium transition-colors"
                      >
                        <span>Discuss a project</span>
                      </Link>
                    </div>

                    <span className="font-mono text-[11px] text-slate-500">
                      {activePillar.number} / 0{SERVICE_PILLARS.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeServicesSection;
