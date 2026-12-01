import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import { projectService } from '../../services/projectService';
import { gameService } from '../../services/gameService';
import {
  LAB_FILTERS,
  LabFilterCategory,
  normalizeLabProject,
  getLabExperiments,
} from '../../data/labData';
import { ScrollReveal } from '../../components/common/ScrollReveal';

const HERO_PHRASES = [
  { text: 'Where ideas', accent: 'from-white via-white to-white/70' },
  { text: 'become', accent: 'from-white via-white to-white/70' },
  { text: 'experiences.', accent: 'from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA]' },
];

/**
 * Section A — Hero: Welcome to the LAB
 * Matches ServicesHero typography, spacing, blur-to-sharp reveal, and lighting language.
 */
const LabHero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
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
      {/* Subtle Technical Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      {/* Abstract Technical Orbital Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        <div
          className={`w-[360px] h-[360px] sm:w-[560px] sm:h-[560px] rounded-full border border-white/[0.04] ${
            shouldReduceMotion ? '' : 'animate-[spin_60s_linear_infinite]'
          }`}
        />
        <div
          className={`absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full border border-dashed border-[#00DDEB]/[0.09] ${
            shouldReduceMotion ? '' : 'animate-[spin_42s_linear_infinite_reverse]'
          }`}
        />
      </div>

      {/* Atmospheric Lighting Aura */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.42, 0.65, 0.42] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[760px] h-[340px] sm:h-[440px] rounded-full bg-gradient-to-tr from-[#4263EB]/20 via-[#00DDEB]/12 to-[#7957D5]/22 blur-[135px]"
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
        {/* Minimal Expressive LAB Identifier */}
        <motion.span
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 12, filter: 'blur(6px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-slate-400 mb-6"
        >
          PSYCODES LAB
        </motion.span>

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
                delay: 0.08 + idx * 0.13,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-[0.22em] last:mr-0 bg-gradient-to-b ${phrase.accent} bg-clip-text text-transparent pb-1`}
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
          From digital products and intelligent systems to interactive worlds and creative experiments — explore what we&apos;ve been building.
        </motion.p>

        {/* Actions */}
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
            <span className="relative z-10">Explore the Lab</span>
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

/**
 * ProjectsPage (LAB) - Curated Creative Technology Archive for PsyCodes Studio
 */
export const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<LabFilterCategory>('all');
  const shouldReduceMotion = useReducedMotion();

  const {
    data: rawProjects = [],
    isLoading: isLoadingProjects,
    isError: isProjectsError,
    error: projectsError,
  } = useQuery({
    queryKey: ['lab-projects'],
    queryFn: () => projectService.getPublished(),
  });

  const { data: rawGames = [] } = useQuery({
    queryKey: ['arcade-games'],
    queryFn: () => gameService.getPublished(),
  });

  const normalizedProjects = useMemo(
    () => rawProjects.filter((p) => p.published !== false).map(normalizeLabProject),
    [rawProjects]
  );

  // Featured Spotlight: primary featured project from actual project data
  const featuredProject = useMemo(
    () =>
      normalizedProjects.find((p) => p.featured) || normalizedProjects[0] || null,
    [normalizedProjects]
  );

  // Filtered projects for Section C — Project Explorer
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return normalizedProjects;
    return normalizedProjects.filter((p) =>
      p.labCategories.includes(activeFilter)
    );
  }, [activeFilter, normalizedProjects]);

  // Experimental Corner: derived from live published game records (not static mock array)
  const experiments = useMemo(() => getLabExperiments(rawGames), [rawGames]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative flex flex-col w-full min-h-screen bg-[#080C18] text-white overflow-x-clip selection:bg-[#00DDEB]/25 selection:text-[#00DDEB]">
      {/* SECTION A — HERO: WELCOME TO THE LAB */}
      <LabHero onExplore={() => scrollToSection('featured')} />

      {/* SECTION B — FEATURED PROJECT SPOTLIGHT */}
      {featuredProject && (
        <section
          id="featured"
          className="relative z-10 scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.07]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400 block mb-2">
                    01 · Featured Spotlight
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                    Selected Flagship Build
                  </h2>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {featuredProject.category_label}
                </span>
              </div>

              <Link
                to={`/lab/${featuredProject.slug}`}
                className="group relative block rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E1530] to-[#080C18] border border-white/10 hover:border-[#4263EB]/50 overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] transition-all duration-500"
              >
                {/* Top Subtle Accent Beam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#00DDEB]/60 to-transparent"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Large Editorial Preview */}
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[480px] bg-[#080C18] overflow-hidden">
                    <img
                      src={featuredProject.cover_image}
                      alt={featuredProject.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0E1530]/60 pointer-events-none" />

                    {/* Status Chip */}
                    <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#080C18]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00DDEB]" />
                      <span>{featuredProject.status}</span>
                    </div>
                  </div>

                  {/* Editorial Narrative */}
                  <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                    <div className="space-y-5">
                      <div className="flex items-center gap-3.5">
                        {featuredProject.logo && (
                          <img
                            src={featuredProject.logo}
                            alt={`${featuredProject.title} icon`}
                            className="w-11 h-11 rounded-xl object-cover border border-white/10 shadow-md shrink-0"
                          />
                        )}
                        <span className="font-mono text-xs uppercase tracking-wider text-[#00DDEB]">
                          {featuredProject.primaryCategoryLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-[1.12] group-hover:text-[#00DDEB] transition-colors">
                        {featuredProject.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {featuredProject.short_description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {featuredProject.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-display font-semibold text-sm text-white group-hover:text-[#00DDEB] transition-colors">
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 group-hover:bg-[#00DDEB] group-hover:text-[#080C18] flex items-center justify-center transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* SECTION C — PROJECT EXPLORER */}
      <section
        id="explorer"
        className="relative z-10 scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400 block mb-2">
                  02 · Project Archive
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                  Explore our work.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
                A curated archive of digital products, intelligent automation pipelines, interactive games, and web platforms engineered by PsyCodes Studio.
              </p>
            </div>

            {/* Interactive Category Filter Bar (horizontally scrollable on mobile) */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 sm:mb-14 border-b border-white/[0.08] no-scrollbar"
            >
              {LAB_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                const count =
                  filter.id === 'all'
                    ? normalizedProjects.length
                    : normalizedProjects.filter((p) =>
                        p.labCategories.includes(filter.id)
                      ).length;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-mono transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#00DDEB] text-[#080C18] font-bold shadow-[0_0_20px_rgba(0,221,235,0.28)]'
                        : 'bg-[#101426]/80 border border-white/10 text-slate-400 hover:text-white hover:border-white/25'
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={`text-[10px] ${
                        isActive ? 'text-[#080C18]/75' : 'text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Asymmetric Editorial Project Grid */}
          {isLoadingProjects ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              {[0, 1].map((s) => (
                <div
                  key={s}
                  className={`${s === 0 ? 'lg:col-span-7' : 'lg:col-span-5'} rounded-[24px] bg-[#101426]/70 border border-white/[0.08] p-8 animate-pulse h-80`}
                />
              ))}
            </div>
          ) : isProjectsError ? (
            <div className="rounded-[24px] bg-[#101426]/70 border border-red-500/30 p-10 text-center max-w-2xl mx-auto">
              <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-2">
                Unable to Load Projects
              </p>
              <p className="text-sm text-slate-300">
                {projectsError instanceof Error
                  ? projectsError.message
                  : 'The PsyCodes Lab database is temporarily unavailable.'}
              </p>
            </div>
          ) : (
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              <motion.div
                layout={!shouldReduceMotion}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8"
              >
                {filteredProjects.map((project, idx) => {
                  // Asymmetric editorial rhythm: alternating 7/5 and 5/7 rows on desktop
                  const isWide = idx % 4 === 0 || idx % 4 === 3;
                  const colSpanClass =
                    filteredProjects.length === 1
                      ? 'lg:col-span-12'
                      : isWide
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5';

                  return (
                    <motion.article
                      key={project.id}
                      layout={!shouldReduceMotion}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 24 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.97 }
                      }
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`${colSpanClass} group flex flex-col`}
                    >
                      <Link
                        to={`/lab/${project.slug}`}
                        className="flex flex-col h-full rounded-[24px] bg-[#101426]/70 border border-white/[0.08] hover:border-[#00DDEB]/40 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)]"
                      >
                        {/* Project Media Preview */}
                        <div
                          className={`relative w-full overflow-hidden bg-[#080C18] ${
                            isWide
                              ? 'aspect-[16/10]'
                              : 'aspect-[16/10] lg:aspect-[4/3]'
                          }`}
                        >
                          <img
                            src={project.cover_image}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#101426]/90 via-[#101426]/15 to-transparent pointer-events-none" />

                          {/* Category & Status Overlay */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                            <span className="px-3 py-1 rounded-full bg-[#080C18]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-200">
                              {project.primaryCategoryLabel}
                            </span>
                            <span className="w-8 h-8 rounded-full bg-[#080C18]/80 backdrop-blur-md border border-white/10 text-slate-300 group-hover:bg-[#00DDEB] group-hover:text-[#080C18] flex items-center justify-center transition-all duration-300">
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>

                        {/* Project Narrative & Tech Tags */}
                        <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-6">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                              <span>{project.category_label}</span>
                              <span>{project.status}</span>
                            </div>

                            <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-[#00DDEB] transition-colors leading-snug">
                              {project.title}
                            </h3>

                            <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                              {project.short_description}
                            </p>
                          </div>

                          <div className="space-y-4">
                            <div className="flex flex-wrap gap-1.5">
                              {project.technologies.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono">
                              <span className="text-slate-300 group-hover:text-white transition-colors">
                                View Project
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              /* Tasteful Empty State for Categories with No Published Entries Yet */
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-[24px] bg-[#101426]/60 border border-dashed border-white/15 p-12 sm:p-16 text-center max-w-2xl mx-auto"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center mx-auto mb-5 text-[#00DDEB]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  New work in preparation
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-7">
                  We&apos;re curating upcoming showcase entries for this category. In the meantime, explore all published builds or reach out to discuss your project.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className="px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-mono text-white transition-colors cursor-pointer"
                  >
                    View All Projects
                  </button>
                  <Link
                    to="/contact"
                    className="px-5 py-2.5 rounded-full bg-[#4263EB] hover:bg-[#5271F0] text-xs font-mono text-white transition-colors"
                  >
                    Start a Project
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          )}
        </div>
      </section>

      {/* SECTION E — EXPERIMENTAL CORNER ("Beyond the Build.") */}
      {experiments.length > 0 && (
        <section
          id="beyond-the-build"
          className="relative z-10 py-20 sm:py-28 border-t border-white/[0.07]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A78BFA] block mb-2">
                    03 · Experimental Corner
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                    Beyond the Build.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-400 mt-3 leading-relaxed">
                    Not everything starts as a finished product. Active prototypes, interactive mechanics, and technical explorations currently in development inside the studio.
                  </p>
                </div>

                <Link
                  to="/arcade"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-[#00DDEB] transition-colors group shrink-0"
                >
                  <span>Visit PsyCodes Arcade</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {experiments.map((exp, idx) => (
                <ScrollReveal key={exp.id} delay={idx * 0.06}>
                  <Link
                    to={exp.href}
                    className="group relative h-full rounded-[24px] bg-[#101426]/55 border border-dashed border-white/15 hover:border-[#7957D5]/60 p-7 sm:p-9 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-6 overflow-hidden"
                  >
                    {/* Subtle Blueprint Corner Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#7957D5]/12 blur-[80px] group-hover:bg-[#7957D5]/22 transition-colors"
                    />

                    <div className="relative z-10 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7957D5]/15 border border-[#7957D5]/30 text-[11px] font-mono text-[#C4B5FD]">
                          <FlaskConical className="w-3.5 h-3.5" />
                          <span>{exp.typeLabel} · {exp.statusLabel}</span>
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">
                          EXP-0{idx + 1}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-bold text-white tracking-tight group-hover:text-[#C4B5FD] transition-colors">
                          {exp.title}
                        </h3>
                        <p className="font-mono text-xs text-slate-500 mt-1">
                          {exp.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-slate-400 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>

                    <div className="relative z-10 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4 text-xs font-mono">
                      <span className="text-slate-500 truncate">
                        {exp.techLine}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-200 group-hover:text-[#00DDEB] shrink-0 transition-colors">
                        <span>Inspect Prototype</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION F — CLOSING CTA */}
      <section className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8 pt-10 pb-28 sm:pb-32">
        <ScrollReveal>
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E1633] to-[#080C18] border border-[#4263EB]/30 p-8 sm:p-14 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_24px_70px_rgba(0,0,0,0.8)] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#00DDEB]/12 blur-[100px]"
            />

            <div className="relative z-10 flex flex-col gap-3 max-w-2xl text-center md:text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                Have something in mind? Let&apos;s experiment.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Every great project starts with an idea. Let&apos;s turn yours into something real.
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
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white/[0.04] border border-white/15 text-white font-mono text-xs uppercase tracking-wider font-medium hover:border-[#00DDEB]/50 hover:bg-white/[0.08] transition-all"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default ProjectsPage;
