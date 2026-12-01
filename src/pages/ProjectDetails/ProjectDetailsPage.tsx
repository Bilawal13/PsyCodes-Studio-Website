import React, { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Code2,
} from 'lucide-react';
import { projectService } from '../../services/projectService';
import { normalizeLabProject } from '../../data/labData';
import { ScrollReveal } from '../../components/common/ScrollReveal';

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const {
    data: rawProjects = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['lab-projects'],
    queryFn: () => projectService.getPublished(),
  });

  const publishedProjects = useMemo(
    () => rawProjects.filter((p) => p.published !== false).map(normalizeLabProject),
    [rawProjects]
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080C18] text-white flex items-center justify-center px-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#00DDEB] border-t-transparent animate-spin" />
          <span className="font-mono text-xs text-slate-400">Loading project dossier...</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#080C18] text-white flex items-center justify-center px-6">
        <div className="max-w-md text-center rounded-2xl bg-[#101426] border border-red-500/30 p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-2">
            Unable to Load Project
          </p>
          <p className="text-sm text-slate-300 mb-6">
            {error instanceof Error ? error.message : 'Project service is currently unavailable.'}
          </p>
          <Link
            to="/lab"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 font-mono text-xs text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to PsyCodes Lab</span>
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = publishedProjects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    return <Navigate to="/lab" replace />;
  }

  const project = publishedProjects[currentIndex];
  const nextProject =
    publishedProjects.length > 1
      ? publishedProjects[(currentIndex + 1) % publishedProjects.length]
      : null;

  const architectureSpecs = [
    { label: 'Core Architecture', value: project.core_architecture },
    { label: 'Runtime Target', value: project.runtime_target },
    { label: 'State Paradigm', value: project.state_paradigm },
    { label: 'Storage Engine', value: project.storage_engine },
  ].filter((spec) => Boolean(spec.value));

  return (
    <div className="relative flex flex-col w-full min-h-screen bg-[#080C18] text-white overflow-x-clip selection:bg-[#00DDEB]/25 selection:text-[#00DDEB]">
      {/* Subtle Top Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[380px] rounded-full blur-[160px] opacity-40 -z-10"
        style={{ background: `${project.accentHex}33` }}
      />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8 pb-24">
        {/* ================= FULL-VIEWPORT PROJECT HERO ================= */}
        <div className="min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10">
          {/* Back Navigation */}
          <ScrollReveal yOffset={14} duration={0.45}>
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <Link
                to="/lab"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <span>Back to PsyCodes Lab</span>
              </Link>

              <span className="font-mono text-xs text-slate-500">
                {project.status}
              </span>
            </div>
          </ScrollReveal>

          {/* Project Hero Header */}
          <ScrollReveal yOffset={20} duration={0.6}>
            <header className="flex flex-col gap-5 my-auto py-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#101426] border border-white/10 font-mono text-xs text-[#00DDEB]">
                {project.primaryCategoryLabel}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {project.category_label}
              </span>
            </div>

            <div className="flex items-center gap-4 sm:gap-5">
              {project.logo && (
                <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl overflow-hidden bg-[#101426] border border-white/10 p-1.5 shrink-0 shadow-xl">
                  <img
                    src={project.logo}
                    alt={`${project.title} logo`}
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
              )}
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08]">
                {project.title}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
              {project.description}
            </p>

            {/* Optional External Links */}
            {(project.github_url || project.project_url || project.play_store_url) && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#101426] border border-white/15 hover:border-[#00DDEB]/50 text-xs font-mono text-white transition-colors"
                  >
                    <Code2 className="w-4 h-4 text-[#00DDEB]" />
                    <span>GitHub Repository</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                )}
                {project.project_url && !project.github_url && (
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4263EB] hover:bg-[#5271F0] text-xs font-mono text-white transition-colors"
                  >
                    <span>Visit Live Project</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.play_store_url && (
                  <a
                    href={project.play_store_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#101426] border border-white/15 hover:border-[#00DDEB]/50 text-xs font-mono text-white transition-colors"
                  >
                    <span>Google Play</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                )}
              </div>
            )}
            </header>
          </ScrollReveal>
        </div>

        {/* Hero Cover Preview */}
        {project.cover_image && (
          <ScrollReveal>
            <div className="relative rounded-[24px] overflow-hidden aspect-[16/9] w-full bg-[#101426] border border-white/10 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] mb-16">
              <img
                src={project.cover_image}
                alt={project.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </ScrollReveal>
        )}

        {/* Main Content & Technical Specifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            {/* Project Challenge */}
            {project.engineering_challenge && (
              <ScrollReveal>
                <section className="rounded-2xl bg-[#101426]/70 border border-white/[0.08] p-7 sm:p-9">
                  <div className="flex items-center gap-2.5 mb-4">
                    <Cpu className="w-5 h-5 text-[#00DDEB]" />
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Objective &amp; Challenge
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {project.engineering_challenge}
                  </p>
                </section>
              </ScrollReveal>
            )}

            {/* What We Developed */}
            {project.features && project.features.length > 0 && (
              <ScrollReveal>
                <section className="flex flex-col gap-6">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    What We Developed
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-[#101426]/65 border border-white/[0.07] flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00DDEB] shrink-0 mt-1" />
                        <span className="text-sm text-slate-300 leading-relaxed">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            )}

            {/* Visual Gallery / Screenshots */}
            {project.screenshots && project.screenshots.length > 0 && (
              <ScrollReveal>
                <section className="flex flex-col gap-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      Visual Gallery
                    </h2>
                    <span className="font-mono text-xs text-slate-500">
                      {project.screenshots.length}{' '}
                      {project.screenshots.length === 1 ? 'Visual' : 'Visuals'}
                    </span>
                  </div>

                  {project.category === 'mobile' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                      {project.screenshots.map((shot, idx) => (
                        <div
                          key={idx}
                          className="group relative rounded-xl overflow-hidden aspect-[9/19] bg-[#101426] border border-white/10 shadow-lg"
                        >
                          <img
                            src={shot}
                            alt={`${project.title} screen ${idx + 1}`}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {project.screenshots.map((shot, idx) => (
                        <div
                          key={idx}
                          className="group relative rounded-2xl overflow-hidden aspect-video bg-[#101426] border border-white/10 shadow-lg"
                        >
                          <img
                            src={shot}
                            alt={`${project.title} preview ${idx + 1}`}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </ScrollReveal>
            )}
          </div>

          {/* Right Column: Approach, Architecture & Tech Stack (4 cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            {architectureSpecs.length > 0 && (
              <ScrollReveal delay={0.05}>
                <div className="rounded-2xl bg-[#101426]/70 border border-white/[0.08] p-6 sm:p-7 space-y-5">
                  <div className="flex items-center gap-2 pb-4 border-b border-white/[0.08]">
                    <Layers className="w-4 h-4 text-[#00DDEB]" />
                    <h2 className="font-display text-lg font-bold text-white">
                      Architecture &amp; Approach
                    </h2>
                  </div>

                  <dl className="space-y-4">
                    {architectureSpecs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          {spec.label}
                        </dt>
                        <dd className="text-sm text-slate-200 mt-1 leading-relaxed">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </ScrollReveal>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <ScrollReveal delay={0.08}>
                <div className="rounded-2xl bg-[#101426]/70 border border-white/[0.08] p-6 sm:p-7 space-y-4">
                  <h2 className="font-display text-lg font-bold text-white pb-3 border-b border-white/[0.08]">
                    Technologies &amp; Tools
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </aside>
        </div>

        {/* Bottom CTA + Next Project Navigation */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-12 border-t border-white/[0.08]">
            <div
              className={`${nextProject ? 'lg:col-span-8' : 'lg:col-span-12'
                } rounded-[24px] bg-gradient-to-br from-[#101426] via-[#0E1633] to-[#080C18] border border-[#4263EB]/30 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6`}
            >
              <div className="max-w-lg">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Have something in mind? Let&apos;s build it.
                </h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Interested in a similar system or tailored digital product? Tell us about your goals.
                </p>
              </div>
              <Link
                to="/contact"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-[0_0_24px_rgba(0,221,235,0.28)] group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {nextProject && (
              <Link
                to={`/lab/${nextProject.slug}`}
                className="lg:col-span-4 rounded-[24px] bg-[#101426]/75 border border-white/[0.08] hover:border-[#00DDEB]/45 p-8 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 group"
              >
                <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">
                  Next Project
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white tracking-tight group-hover:text-[#00DDEB] transition-colors line-clamp-2">
                    {nextProject.title}
                  </h3>
                  <div className="mt-3 inline-flex items-center gap-2 text-xs font-mono text-slate-300 group-hover:text-white">
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
