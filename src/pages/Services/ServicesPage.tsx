import React, { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, ArrowDown, Plus } from 'lucide-react';
import {
  APPROACH_STAGES,
  SERVICE_COMBINATIONS,
} from '../../data/servicesData';
import { ServicesMarquee } from '../../components/services/ServicesMarquee';
import { HomeServicesSection } from '../../components/home/HomeServicesSection';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { usePublishedServices } from '../../hooks/useServices';
import { mergeServicesCatalog } from '../../services/servicesCatalog';

const HERO_PHRASES = [
  { text: 'We build.', accent: 'from-white via-white to-white/70' },
  { text: 'We automate.', accent: 'from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA]' },
  { text: 'We create.', accent: 'from-white via-white to-white/70' },
];

/**
 * Section A — Hero
 * Full-viewport atmospheric opening with Spline-inspired blur-to-sharp reveal,
 * headline "We build. We automate. We create.", and primary inquiry CTA.
 */
const ServicesHero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.72], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.72], ['0px', '-44px']);

  const btnX = useMotionValue(-120);
  const btnY = useMotionValue(-120);
  const btnGlow = useMotionTemplate`radial-gradient(120px circle at ${btnX}px ${btnY}px, rgba(0, 221, 235, 0.32), transparent 70%)`;

  const handleBtnMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    btnX.set(e.clientX - rect.left);
    btnY.set(e.clientY - rect.top);
  };

  const handleBtnLeave = () => {
    btnX.set(-120);
    btnY.set(-120);
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 overflow-hidden"
    >
      {/* Atmospheric Lighting Aura */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.45, 0.68, 0.45] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[780px] h-[340px] sm:h-[460px] rounded-full bg-gradient-to-tr from-[#4263EB]/20 via-[#00DDEB]/12 to-[#7957D5]/20 blur-[135px]"
      />

      {/* Centered Hero Copy & CTAs */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: heroOpacity, scale: heroScale, y: heroY }
        }
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center"
      >
        <h1 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] tracking-[-0.035em] leading-[1.06] mb-6 sm:mb-8">
          {HERO_PHRASES.map((phrase, idx) => (
            <motion.span
              key={phrase.text}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 26, filter: 'blur(12px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.8,
                delay: 0.08 + idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`block sm:inline-block sm:mr-[0.22em] last:mr-0 bg-gradient-to-b ${phrase.accent} bg-clip-text text-transparent pb-1`}
            >
              {phrase.text}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 18, filter: 'blur(8px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl text-slate-400 font-sans font-normal leading-relaxed max-w-2xl mb-10 sm:mb-12"
        >
          Software engineering, intelligent AI automation, commercial media production, and distinctive brand design — crafted together under one studio.
        </motion.p>

        {/* Hero Actions */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 16, scale: 0.97 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            type="button"
            onClick={onExplore}
            onMouseMove={handleBtnMove}
            onMouseLeave={handleBtnLeave}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/[0.07] hover:bg-white/[0.11] border border-white/15 hover:border-[#00DDEB]/50 backdrop-blur-xl text-white font-display font-medium text-sm sm:text-base tracking-tight shadow-[0_0_35px_rgba(0,221,235,0.12),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_0_48px_rgba(0,221,235,0.24)] transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: btnGlow }}
            />
            <span className="relative z-10">Explore our services</span>
            <span className="relative z-10 w-6 h-6 rounded-full bg-white/10 group-hover:bg-[#00DDEB]/20 flex items-center justify-center transition-colors">
              <ArrowDown className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-y-0.5 transition-transform duration-300" />
            </span>
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#4263EB] hover:bg-[#5271F0] text-white font-display font-medium text-sm sm:text-base tracking-tight shadow-[0_0_30px_rgba(66,99,235,0.3)] hover:shadow-[0_0_42px_rgba(66,99,235,0.45)] transition-all duration-300 group"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>

    </section>
  );
};

export const ServicesPage: React.FC = () => {
  const { data: catalogData } = usePublishedServices();
  const { additionalOfferings } = useMemo(
    () =>
      mergeServicesCatalog(catalogData?.services ?? [], {
        initialized: catalogData?.initialized ?? false,
      }),
    [catalogData]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative flex flex-col w-full min-h-screen bg-[#080C18] text-white overflow-x-clip selection:bg-[#00DDEB]/25 selection:text-[#00DDEB]">
      {/* SECTION A — HERO */}
      <ServicesHero onExplore={() => scrollToSection('overview')} />

      {/* SECTION B — INTERACTIVE 5-PILLAR DISCOVERY SHOWCASE */}
      <HomeServicesSection sectionId="overview" />

      {/* CONTINUOUS CAPABILITIES MARQUEE */}
      <ServicesMarquee />

      {/* LIVE ADMIN-MANAGED ADDITIONAL OFFERINGS (shown when published in Supabase `services`) */}
      {additionalOfferings.length > 0 && (
        <section
          id="additional-offerings"
          className="relative z-10 py-16 sm:py-24 border-t border-white/[0.07]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="max-w-2xl mb-10 sm:mb-12">
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500 block mb-2">
                  SPECIALIZED CAPABILITIES
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.1]">
                  Additional Studio Offerings
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {additionalOfferings.map((svc, idx) => (
                <ScrollReveal key={svc.id} delay={idx * 0.05}>
                  <Link
                    to={`/contact?subject=${encodeURIComponent(svc.title)}`}
                    state={{ subject: svc.title }}
                    className="group h-full rounded-2xl bg-[#101426]/65 border border-white/[0.08] hover:border-[#00DDEB]/40 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-5"
                  >
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#00DDEB] block mb-2">
                        {svc.discipline_tag}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-[#00DDEB] transition-colors mb-2.5">
                        {svc.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-white transition-colors">
                      <span>Discuss this offering</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION D — OUR APPROACH (5 STAGES) */}
      <section
        id="approach"
        className="relative z-10 py-20 sm:py-28 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl mb-14 sm:mb-16">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                Our Approach
              </h2>
              <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed">
                A clear, structured progression from initial discovery through launch—built for transparency and momentum at every stage.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Subtle Desktop Connecting Line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-[#4263EB]/40 via-[#00DDEB]/35 to-[#7957D5]/40"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
              {APPROACH_STAGES.map((stage, idx) => (
                <ScrollReveal key={stage.number} delay={idx * 0.06}>
                  <div className="relative pt-2 lg:pt-12 flex flex-col gap-3">
                    {/* Stage Node on Desktop Rail */}
                    <div className="hidden lg:flex items-center justify-center w-6 h-6 rounded-full bg-[#080C18] border border-[#00DDEB]/50 absolute top-4 left-0">
                      <span className="w-2 h-2 rounded-full bg-[#00DDEB]" />
                    </div>

                    <span className="font-mono text-xs font-semibold text-[#00DDEB] tracking-wider">
                      {stage.number}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white tracking-tight">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E — COMBINING SERVICES */}
      <section
        id="combinations"
        className="relative z-10 py-20 sm:py-28 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                  Combine services for a complete solution.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
                Our five pillars are designed to work seamlessly together. Here are common ways clients pair our capabilities to move faster with a single team.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICE_COMBINATIONS.map((combo, idx) => {
              const comboSubject = `${combo.left} + ${combo.right}`;
              return (
                <ScrollReveal key={combo.id} delay={idx * 0.05}>
                  <Link
                    to={`/contact?subject=${encodeURIComponent(comboSubject)}`}
                    state={{ subject: comboSubject }}
                    className="group h-full rounded-2xl bg-[#101426]/65 border border-white/[0.07] hover:border-[#00DDEB]/40 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-5"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 mb-4">
                        <span>PILLAR {combo.leftPillar}</span>
                        <span className="text-[#00DDEB]">+</span>
                        <span>PILLAR {combo.rightPillar}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="font-display text-lg font-bold text-white group-hover:text-[#00DDEB] transition-colors">
                          {combo.left}
                        </span>
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/[0.06] border border-white/10 text-[#00DDEB]">
                          <Plus className="w-3.5 h-3.5" />
                        </span>
                        <span className="font-display text-lg font-bold text-white">
                          {combo.right}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {combo.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-white transition-colors">
                      <span>Request this combination</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION F — FINAL CTA */}
      <section className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8 pt-8 pb-28 sm:pb-32">
        <ScrollReveal>
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E1633] to-[#080C18] border border-[#4263EB]/30 p-8 sm:p-14 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_24px_70px_rgba(0,0,0,0.8)] overflow-hidden">
            {/* Subtle Ambient Corner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#00DDEB]/12 blur-[100px]"
            />

            <div className="relative z-10 flex flex-col gap-3 max-w-2xl text-center md:text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                Have an idea? Let&apos;s build it.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you&apos;re a business, startup, creator, or brand looking to engineer a product, automate operations, or elevate your visual presence — let&apos;s talk about what we can build together.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-[0_0_28px_rgba(0,221,235,0.28)] group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/lab"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white/[0.04] border border-white/15 text-white font-mono text-xs uppercase tracking-wider font-medium hover:border-[#00DDEB]/50 hover:bg-white/[0.08] transition-all"
              >
                Explore PsyCodes Lab
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default ServicesPage;
