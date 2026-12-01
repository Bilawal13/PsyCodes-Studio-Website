import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { projectService } from '../../services/projectService';
import { normalizeLabProject } from '../../data/labData';
import { ScrollReveal } from '../common/ScrollReveal';

/**
 * HomeLabSection — Section 4: PSYCODES LAB SHOWCASE
 * Consolidated with the canonical `/lab` project registry (`projectService.getPublished()`).
 * Displays only verified, published featured projects — zero hardcoded fictional projects or silent mock fallbacks.
 */
export const HomeLabSection: React.FC = () => {
  const {
    data: rawProjects = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['lab-projects'],
    queryFn: () => projectService.getPublished(),
  });

  const featuredProjects = useMemo(() => {
    const published = rawProjects
      .filter((p) => p.published !== false)
      .map(normalizeLabProject);
    const featured = published.filter((p) => p.featured);
    return (featured.length > 0 ? featured : published).slice(0, 3);
  }, [rawProjects]);

  return (
    <section
      className="relative w-full bg-[#0b0f17] border-b border-surface-border-subtle text-left"
      id="psycode-lab"
    >
      {/* Colossal Sticky Background Typography — Stays pinned in viewport behind cards */}
      <div
        aria-hidden="true"
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center pointer-events-none select-none z-0 overflow-hidden px-4 text-center"
      >
        <h2 className="font-display font-bold text-5xl sm:text-7xl md:text-[10vw] lg:text-[12vw] uppercase tracking-[-0.035em] bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent whitespace-nowrap text-center select-none leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
          PsyCodes Lab
        </h2>

        <div className="mt-4 sm:mt-6 flex flex-col items-center gap-2 max-w-2xl px-4">
          <p className="text-xs sm:text-base text-slate-400 font-sans tracking-wide">
            Selected builds, prototypes, and digital products from the PsyCodes Studio lab
          </p>
        </div>
      </div>

      {/* Foreground Content: Real Published Lab Projects scrolling over the sticky title */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full mt-0 pt-24 sm:pt-36 pb-40">
        {isLoading ? (
          <div className="flex flex-col gap-10 sm:gap-14">
            {[0, 1].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-2xl bg-[#0e131d]/95 border border-surface-border p-8 sm:p-10 animate-pulse"
              >
                <div className="h-5 w-32 bg-white/10 rounded mb-4" />
                <div className="h-7 w-72 bg-white/10 rounded mb-3" />
                <div className="h-4 w-full max-w-xl bg-white/5 rounded" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-2xl bg-[#0e131d]/95 border border-red-500/30 p-8 sm:p-10 text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-2">
              Lab Archive Unavailable
            </p>
            <p className="text-sm text-slate-300">
              {error instanceof Error ? error.message : 'Unable to load published lab projects right now.'}
            </p>
          </div>
        ) : featuredProjects.length === 0 ? (
          <div className="rounded-2xl bg-[#0e131d]/95 border border-white/10 p-8 sm:p-10 text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-wider text-[#00DDEB] mb-2">
              PsyCodes Lab
            </p>
            <p className="text-sm text-slate-300">
              New studio builds are being prepared for public release. Visit the Lab or start a conversation with our team.
            </p>
          </div>
        ) : (
        <div className="flex flex-col gap-10 sm:gap-14">
          {featuredProjects.map((project, idx) => (
            <ScrollReveal key={project.id || project.slug} delay={idx * 0.06} amount={0.08}>
              <div className="rounded-2xl bg-[#0e131d]/95 border border-surface-border p-6 sm:p-8 lg:p-10 hover:border-slate-500/60 transition-colors duration-300 shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: project.accentHex }}
                      />
                      <span className="text-[11px] font-mono tracking-wider text-[#00DDEB] uppercase font-medium">
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <div className="text-xs font-mono text-text-subtle mb-1">
                        {project.primaryCategoryLabel} · {project.category_label}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm text-text-muted leading-relaxed">
                      {project.short_description || project.description}
                    </p>

                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-surface-border-subtle">
                        {project.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-900 border border-surface-border text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-2">
                      <Link
                        to={`/lab/${project.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-mono text-white hover:text-[#00DDEB] transition-colors group"
                      >
                        <span>Explore Project</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <Link
                      to={`/lab/${project.slug}`}
                      className="block relative aspect-video rounded-xl bg-[#080C18] border border-surface-border overflow-hidden group"
                    >
                      {project.cover_image ? (
                        <img
                          src={project.cover_image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-white/25">
                          {project.title}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        )}

        {/* Link to Full LAB */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/lab"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-[#00DDEB]/50 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors group"
          >
            <span>Explore Full PsyCodes Lab</span>
            <ArrowRight className="w-4 h-4 text-[#00DDEB] group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeLabSection;
