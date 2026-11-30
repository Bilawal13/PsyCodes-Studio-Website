import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  FlaskConical,
  Gamepad2,
  ChevronDown,
} from 'lucide-react';
import {
  STUDIO_PRINCIPLES,
  STUDIO_WORK_STAGES,
  STUDIO_TEAM,
} from '../../data/studioData';
import { ScrollReveal } from '../../components/common/ScrollReveal';

const STUDIO_EMBLEM = '/assets/logo/psycodes_new_logo_hd.png';

const HERO_WORDS = [
  { text: 'WE', accent: 'from-white via-white to-white/75' },
  { text: 'ARE', accent: 'from-white via-white to-white/75' },
  { text: 'PSYCODES.', accent: 'from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA]' },
];

/**
 * Section A — Studio Hero
 * Expressive editorial opening matching Services, LAB, and ARCADE design conventions.
 */
const StudioHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.72], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.72], ['0px', '-44px']);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 58% at 50% 50%, black 20%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 68% 58% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      {/* Atmospheric Blue & Violet Studio Aura */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.06, 1], opacity: [0.42, 0.65, 0.42] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[820px] h-[340px] sm:h-[460px] rounded-full bg-gradient-to-tr from-[#4263EB]/20 via-[#7957D5]/20 to-[#00DDEB]/14 blur-[140px]"
      />

      {/* Centered Editorial Hero */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: heroOpacity, scale: heroScale, y: heroY }
        }
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center"
      >
        {/* Official Brand Emblem */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 0.9, filter: 'blur(8px)' }
          }
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 sm:mb-9"
        >
          <img
            src={STUDIO_EMBLEM}
            alt="PsyCodes Studio Emblem"
            className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-[0_0_24px_rgba(0,221,235,0.4)]"
          />
        </motion.div>

        <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-0.035em] leading-[1.03] mb-6 sm:mb-7">
          {HERO_WORDS.map((word, idx) => (
            <motion.span
              key={word.text}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 26, filter: 'blur(12px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.8,
                delay: 0.08 + idx * 0.13,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-[0.22em] last:mr-0 bg-gradient-to-b ${word.accent} bg-clip-text text-transparent pb-1`}
            >
              {word.text}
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
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-lg sm:text-2xl md:text-[1.65rem] font-medium text-white/90 tracking-tight max-w-3xl leading-snug mb-5"
        >
          An independent creative technology studio turning ideas into digital experiences.
        </motion.p>

        <motion.p
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 16, filter: 'blur(6px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm sm:text-base md:text-lg text-slate-400 font-sans leading-relaxed max-w-2xl"
        >
          We bring together engineering, artificial intelligence, design and creativity to build meaningful digital products and experiences.
        </motion.p>
      </motion.div>

    </section>
  );
};

/**
 * AboutPage (STUDIO / MANIFESTO)
 * Expressive editorial identity page for PsyCodes Studio.
 */
export const AboutPage: React.FC = () => {
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null);
  const [showMoreTeam, setShowMoreTeam] = useState(false);

  const [leadMember, ...additionalMembers] = STUDIO_TEAM;

  return (
    <div className="relative flex flex-col w-full min-h-screen bg-[#080C18] text-white overflow-x-clip selection:bg-[#00DDEB]/25 selection:text-[#00DDEB]">
      {/* SECTION A — STUDIO HERO */}
      <StudioHero />

      {/* SECTION B — OUR MANIFESTO (Art-Directed Editorial Composition, No Boxed Card) */}
      <section
        id="manifesto"
        className="relative z-10 py-24 sm:py-36 border-t border-white/[0.07] bg-gradient-to-b from-[#080C18] via-[#0C1022] to-[#080C18]"
      >
        {/* Subtle Editorial Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-0 w-[460px] h-[460px] rounded-full bg-[#7957D5]/10 blur-[160px] -z-10"
        />

        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500 block mb-6">
              Our Manifesto
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] tracking-[-0.03em] leading-[1.06] text-white max-w-5xl mb-8">
              WE BELIEVE IDEAS DESERVE TO BECOME{' '}
              <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                REALITY.
              </span>
            </h2>

            <p className="font-display text-xl sm:text-2xl md:text-3xl font-medium text-white/85 tracking-tight mb-16 sm:mb-20">
              Not just imagined. Not just discussed. Built.
            </p>
          </ScrollReveal>

          {/* Editorial Asymmetric Text Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 hidden lg:block pt-2">
              <div className="h-px w-20 bg-gradient-to-r from-[#00DDEB] to-transparent mb-4" />
              <p className="font-mono text-xs text-slate-500 uppercase tracking-[0.2em] leading-relaxed">
                Engineering · Intelligence · Imagination
              </p>
            </div>

            <div className="lg:col-span-8 space-y-8 sm:space-y-10">
              <ScrollReveal delay={0.05}>
                <p className="font-display text-xl sm:text-2xl text-slate-200 leading-relaxed font-normal">
                  We believe technology should empower creativity, design should have purpose, and innovation should solve real problems.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-sans">
                  We experiment, challenge conventions and bring ideas to life through engineering, intelligence and imagination.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-sans">
                  We believe great digital experiences are not created by following every trend. They&apos;re created by understanding the problem, exploring possibilities and executing with intention.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="pt-8 sm:pt-10 border-t border-white/10">
                  <p className="font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight">
                    <span className="text-white">WE CODE.</span>{' '}
                    <span className="text-[#00DDEB]">WE CREATE.</span>{' '}
                    <span className="text-[#A78BFA]">WE AUTOMATE.</span>
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C — OUR PHILOSOPHY (4 Guiding Principles) */}
      <section
        id="philosophy"
        className="relative z-10 py-24 sm:py-32 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500 block mb-3">
                  Our Philosophy
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                  Principles that guide every build.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
                How we think about craft, problem-solving, and the intersection of design and engineering.
              </p>
            </div>
          </ScrollReveal>

          {/* Editorial Asymmetric Principles Arrangement */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {STUDIO_PRINCIPLES.map((principle, idx) => {
              const isWide = idx === 0 || idx === 3;
              return (
                <ScrollReveal
                  key={principle.number}
                  delay={idx * 0.06}
                  className={isWide ? 'lg:col-span-7' : 'lg:col-span-5'}
                >
                  <div className="group relative h-full rounded-[24px] bg-[#101426]/65 border border-white/[0.07] hover:border-white/20 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-8 overflow-hidden">
                    {/* Subtle Accent Top Hairline */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[2px] opacity-50 group-hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(90deg, ${principle.accentHex}, transparent 75%)`,
                      }}
                    />

                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-3xl sm:text-4xl font-bold tracking-tight ${principle.accentText}`}
                      >
                        {principle.number}
                      </span>
                      <span
                        className="w-2 h-2 rounded-full opacity-75"
                        style={{ backgroundColor: principle.accentHex }}
                      />
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {principle.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D — THE TEAM (Verified Team Members Only, Adaptive Layout) */}
      <section
        id="team"
        className="relative z-10 py-24 sm:py-32 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mb-14 sm:mb-18">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500 block mb-3">
                The Team
              </span>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] mb-4">
                THE MINDS BEHIND THE MAGIC.
              </h2>
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
                Different perspectives. Shared curiosity. One creative direction.
              </p>
            </div>
          </ScrollReveal>

          {/* Featured Founder Card (Bilawal Feroze) */}
          {leadMember && (
            <ScrollReveal>
              {(() => {
                const member = leadMember;
                const isExpanded = expandedMemberId === member.id;
                return (
                  <div className="rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E152E] to-[#080C18] border border-white/10 overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                      {/* Crisp HD Framed Editorial Portrait */}
                      <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col items-center justify-center gap-4 bg-[#080C18]/50 border-b lg:border-b-0 lg:border-r border-white/[0.06] h-full">
                        <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border border-white/15 bg-[#080C18] shadow-[0_20px_50px_rgba(0,0,0,0.7)] group">
                          <img
                            src={member.portrait}
                            alt={`${member.name} — ${member.role}`}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                        <span className="px-3.5 py-1 rounded-full bg-[#080C18]/85 border border-white/10 font-mono text-[11px] uppercase tracking-wider text-[#00DDEB]">
                          {member.badge}
                        </span>
                      </div>

                      {/* Profile Details */}
                      <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
                        <div className="space-y-5">
                          <div>
                            <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                              {member.name}
                            </h3>
                            <p className="font-mono text-xs sm:text-sm text-[#00DDEB] uppercase tracking-wider mt-2">
                              {member.role}
                            </p>
                          </div>

                          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                            {member.bio}
                          </p>

                          {member.extendedNote && (
                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedMemberId(
                                    isExpanded ? null : member.id
                                  )
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
                              >
                                <span>
                                  {isExpanded ? 'Less about focus' : 'More about focus'}
                                </span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                              {isExpanded && (
                                <p className="text-sm text-slate-400 leading-relaxed mt-3 max-w-xl">
                                  {member.extendedNote}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="flex flex-wrap gap-2 pt-2">
                            {member.specialties.map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {member.links && (
                          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                            {member.links.github && (
                              <a
                                href={member.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-200 hover:text-white transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {member.links.linkedin && (
                              <a
                                href={member.links.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-200 hover:text-white transition-colors"
                              >
                                <Linkedin className="w-3.5 h-3.5" />
                                <span>LinkedIn</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </ScrollReveal>
          )}

          {/* View More Toggle Button under Bilawal */}
          {additionalMembers.length > 0 && (
            <div className="mt-10 flex flex-col items-center">
              <button
                type="button"
                onClick={() => setShowMoreTeam((prev) => !prev)}
                aria-expanded={showMoreTeam}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#101426] hover:bg-[#161C36] border border-white/15 hover:border-[#00DDEB]/50 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300 shadow-[0_12px_35px_rgba(0,0,0,0.45)] hover:shadow-[0_0_28px_rgba(0,221,235,0.2)] cursor-pointer"
              >
                <span>{showMoreTeam ? 'Show Less' : 'View More'}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#00DDEB] transition-transform duration-300 ${
                    showMoreTeam ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Expandable Additional Team Members */}
              <AnimatePresence initial={false}>
                {showMoreTeam && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full mt-10"
                  >
                    <div
                      className={
                        additionalMembers.length === 1
                          ? 'space-y-8'
                          : additionalMembers.length === 2
                            ? 'grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto'
                            : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                      }
                    >
                      {additionalMembers.map((member) => {
                        const isExpanded = expandedMemberId === member.id;

                        if (additionalMembers.length === 1) {
                          return (
                            <article
                              key={member.id}
                              className="rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E152E] to-[#080C18] border border-white/10 overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)]"
                            >
                              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                                <div className="lg:col-span-5 relative aspect-[4/5] lg:aspect-auto lg:min-h-[440px] bg-[#080C18] overflow-hidden group">
                                  <img
                                    src={member.portrait}
                                    alt={`${member.name} — ${member.role}`}
                                    loading="lazy"
                                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0E152E]/50 pointer-events-none" />
                                  <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-[#080C18]/80 backdrop-blur-md border border-white/10 font-mono text-[11px] uppercase tracking-wider text-[#00DDEB]">
                                    {member.badge}
                                  </span>
                                </div>

                                <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
                                  <div className="space-y-5">
                                    <div>
                                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                                        {member.name}
                                      </h3>
                                      <p className="font-mono text-xs sm:text-sm text-[#00DDEB] uppercase tracking-wider mt-2">
                                        {member.role}
                                      </p>
                                    </div>

                                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                                      {member.bio}
                                    </p>

                                    {member.extendedNote && (
                                      <div>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setExpandedMemberId(
                                              isExpanded ? null : member.id
                                            )
                                          }
                                          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
                                        >
                                          <span>
                                            {isExpanded ? 'Less about focus' : 'More about focus'}
                                          </span>
                                          <ChevronDown
                                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                              isExpanded ? 'rotate-180' : ''
                                            }`}
                                          />
                                        </button>
                                        {isExpanded && (
                                          <p className="text-sm text-slate-400 leading-relaxed mt-3 max-w-xl">
                                            {member.extendedNote}
                                          </p>
                                        )}
                                      </div>
                                    )}

                                    <div className="flex flex-wrap gap-2 pt-2">
                                      {member.specialties.map((skill) => (
                                        <span
                                          key={skill}
                                          className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                                        >
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </article>
                          );
                        }

                        return (
                          <article
                            key={member.id}
                            className="group rounded-[24px] bg-gradient-to-b from-[#101426]/85 to-[#0A0F1F]/90 border border-white/[0.08] hover:border-white/15 overflow-hidden flex flex-col h-full transition-colors duration-300 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)]"
                          >
                            {/* Crisp HD Framed Portrait Stage */}
                            <div className="pt-8 pb-4 px-6 flex flex-col items-center gap-3.5 bg-gradient-to-b from-[#080C18]/75 to-transparent">
                              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-white/15 bg-[#080C18] shadow-[0_16px_40px_rgba(0,0,0,0.65)]">
                                <img
                                  src={member.portrait}
                                  alt={`${member.name} — ${member.role}`}
                                  loading="lazy"
                                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                                />
                              </div>
                              <span className="px-3 py-1 rounded-full bg-[#080C18]/85 border border-white/10 font-mono text-[10px] uppercase tracking-wider text-[#00DDEB]">
                                {member.badge}
                              </span>
                            </div>
                            <div className="px-6 pb-6 pt-2 flex flex-col justify-between flex-1 gap-4 text-center sm:text-left">
                              <div>
                                <h3 className="font-display text-2xl font-bold text-white">
                                  {member.name}
                                </h3>
                                <p className="font-mono text-xs text-[#00DDEB] uppercase mt-1">
                                  {member.role}
                                </p>
                                <p className="text-sm text-slate-400 leading-relaxed mt-3">
                                  {member.bio}
                                </p>
                                {member.extendedNote && (
                                  <div className="mt-3">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedMemberId(
                                          isExpanded ? null : member.id
                                        )
                                      }
                                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
                                    >
                                      <span>
                                        {isExpanded ? 'Less about focus' : 'More about focus'}
                                      </span>
                                      <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                          isExpanded ? 'rotate-180' : ''
                                        }`}
                                      />
                                    </button>
                                    {isExpanded && (
                                      <p className="text-xs text-slate-400 leading-relaxed mt-2">
                                        {member.extendedNote}
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.07]">
                                {member.specialties.map((skill) => (
                                  <span
                                    key={skill}
                                    className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* SECTION E — HOW WE WORK (5-Stage Process Sequence) */}
      <section
        id="how-we-work"
        className="relative z-10 py-24 sm:py-32 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mb-14 sm:mb-18">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500 block mb-3">
                How We Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                THOUGHTFUL BY DESIGN. BUILT WITH INTENTION.
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Desktop Connecting Rail */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-[#4263EB]/40 via-[#00DDEB]/40 to-[#7957D5]/40"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {STUDIO_WORK_STAGES.map((stage, idx) => (
                <ScrollReveal key={stage.number} delay={idx * 0.06}>
                  <div className="relative pt-2 lg:pt-12 flex flex-col gap-3">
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

      {/* SECTION F — BEYOND THE SCREEN (Connecting to LAB & ARCADE) */}
      <section
        id="beyond-the-screen"
        className="relative z-10 py-24 sm:py-32 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500 block mb-3">
                Beyond the Screen
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08] mb-4">
                ALWAYS EXPLORING WHAT&apos;S POSSIBLE.
              </h2>
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
                Beyond client work, we&apos;re interested in experimenting with ideas, exploring emerging technologies and building things simply because they could be interesting.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <ScrollReveal delay={0.05}>
              <Link
                to="/lab"
                className="group relative h-full rounded-[24px] bg-[#101426]/70 border border-white/[0.08] hover:border-[#00DDEB]/45 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-8 overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#4263EB]/15 border border-[#4263EB]/30 flex items-center justify-center text-[#00DDEB]">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-[#00DDEB] transition-colors">
                    PsyCodes LAB
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                    Explore our published digital products, mobile applications, AI automation pipelines, and studio software systems.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300 group-hover:text-white">
                    Enter the LAB
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#00DDEB] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <Link
                to="/arcade"
                className="group relative h-full rounded-[24px] bg-[#101426]/70 border border-white/[0.08] hover:border-[#7957D5]/55 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-8 overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#7957D5]/15 border border-[#7957D5]/30 flex items-center justify-center text-[#C4B5FD]">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-[#C4B5FD] transition-colors">
                    PsyCodes ARCADE
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                    Play browser-native games and follow interactive Unity experiments currently in development inside the studio.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300 group-hover:text-white">
                    Step into the Arcade
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#C4B5FD] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION G — CLOSING STATEMENT & CTA */}
      <section className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8 pt-8 pb-28 sm:pb-32">
        <ScrollReveal>
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E1633] to-[#080C18] border border-[#4263EB]/30 p-8 sm:p-14 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_24px_70px_rgba(0,0,0,0.8)] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#00DDEB]/12 blur-[100px]"
            />

            <div className="relative z-10 flex flex-col gap-3 max-w-2xl text-center md:text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                LET&apos;S MAKE SOMETHING MEANINGFUL.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether it&apos;s a new idea, a complex challenge or something that hasn&apos;t been built before, we&apos;re always interested in exploring what&apos;s possible.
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
                Explore Our Work
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default AboutPage;
