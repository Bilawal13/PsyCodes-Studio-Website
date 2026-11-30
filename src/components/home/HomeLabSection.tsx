import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

export interface LabShowcaseProject {
  id: string;
  badge: string;
  image: string;
  labTag: string;
  title: string;
  description: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  technologies: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const LAB_SHOWCASE_PROJECTS: LabShowcaseProject[] = [
  {
    id: 'nexus-core',
    badge: 'LIVE IN PRODUCTION',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeQcLjvPEEUazrZgJ8CpiP8twKCgeUylDv_j3F76hXHtUG6ZT4D7vSlWLmqxR5Bd2bHS8FHrIbVsFjz7Z3jcWfy__99SJG4NHnc_YdQehKdYu28pjFgC3alIk6iBfZwYmsXf3q_-eJSyLlbKBkDW3xOr40EaO_0Q5aoePGrqYnAbvu2cJIj0Mk8Q9tYv3ZniHNgA2RfMJLkplnSSfi-l7KOqeHgDYVoBxPdWvH3Uw',
    labTag: 'AI LAB / PLATFORM CORE',
    title: 'NexusCore AI Platform',
    description: 'Autonomous workflow orchestration processing high-volume event data daily with custom agent routing and sub-second vector caching. Replaces multi-step operations with self-tuning neural agents.',
    stat1Label: 'LATENCY REDUCTION',
    stat1Value: '-74% SLA',
    stat2Label: 'DAILY EVENTS',
    stat2Value: '4.2M Operations',
    technologies: ['FastAPI', 'PyTorch', 'Qdrant Vector', 'Redis Streams', 'React 19'],
    ctaLabel: 'Inspect Architecture',
    ctaHref: '/contact',
  },
  {
    id: 'aetheria-protocol',
    badge: 'INTERNAL BETA 0.8',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoqZQUeS3KXvYdoiCySt_Sxihrmf90jm0xn8KgCUKPu5cgKhA9zFD0qd-1u-La_39pJbwjuoq9CkBCAhVdJJ-lkJwcsfXrAm1n5vjis8H_Ej-vIhOf6FCXLZJeQJCNnlNNj97lNM4nl6f2OSeToPSU4rULchK8tSwo0P0JQhtbAn5MPLfoTvAeeK5SGBJC468N1mWecvADh4iEC0YpcT26UyH_lmK_YNBNk_8Ysfk',
    labTag: 'GAME LAB / REAL-TIME 3D',
    title: 'Aetheria: Chronicle Protocol',
    description: 'Real-time spatial simulation powered by Unity 6 Universal Render Pipeline with custom compute shader volumetric fog, procedural biomes, and authoritative low-latency multiplayer netcode.',
    stat1Label: 'BENCHMARK RUNTIME',
    stat1Value: 'Locked 60 FPS',
    stat2Label: 'LIGHTING PIPELINE',
    stat2Value: 'Dynamic GPU Compute',
    technologies: ['Unity 6 Engine', 'HLSL Compute Shaders', 'DOTS Architecture', 'Spatial Netcode', 'Blender / Substance'],
    ctaLabel: 'View Engine Specs',
    ctaHref: '/contact',
  },
  {
    id: 'pulseflow-telemetry',
    badge: 'STAGE 4 ENTERPRISE',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh_IMmASrBBbpP3KZVAgqfn4n5SVMNwWTZC1r0YWzYSo-yG5FOIh91xF_s41xJa3-BsZ0YKHUnHHB5Juw8NItdvPmQUQJ11gpwKTMS_Cp1x7mb8Kc3ykSm1eh5cG17tC8NLr5JdyOchZ3jvUCpbsYohVwuBOGTQaSxxAJO-gmitvPbwU1nEppQ3v0-jqQBmej6N_vEtihs8q-YOPTKNZzvEmFzWoVOU0JepbdLZLs',
    labTag: 'SOFTWARE LAB / OBSERVABILITY',
    title: 'PulseFlow Telemetry Platform',
    description: 'Enterprise data streaming platform capturing real-time telemetry from IoT fleets and web infrastructure with sub-40ms end-to-end analytical query response times.',
    stat1Label: 'PROCESSING SPEED',
    stat1Value: '< 40ms Target',
    stat2Label: 'DATA ACCURACY',
    stat2Value: '99.999% Reliability',
    technologies: ['Rust Runtime', 'ClickHouse OLAP', 'Apache Kafka', 'Next.js 15', 'Tailwind CSS'],
    ctaLabel: 'Review Benchmark Data',
    ctaHref: '/contact',
  },
];

/**
 * HomeLabSection - Section 4: PSYCODES LAB & WATERMARK SCROLL SECTION
 * Styled strictly matching the reference video:
 * - Huge "PsyCodes Lab" display heading in the exact video font style.
 * - Pinned (sticky) in the viewport background as you scroll through the section.
 * - When entering the section, the entire screen displays ONLY "PsyCodes Lab".
 * - As the user scrolls, the project showcase cards emerge from below and scroll over it until they end.
 */
export const HomeLabSection: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0b0f17] border-b border-surface-border-subtle text-left" id="psycode-lab">
      {/* Colossal Sticky Background Typography - Stays pinned in viewport behind cards */}
      <div
        aria-hidden="true"
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center pointer-events-none select-none z-0 overflow-hidden px-4 text-center"
      >
        <h2 className="font-display font-bold text-5xl sm:text-7xl md:text-[10vw] lg:text-[12vw] uppercase tracking-[-0.035em] bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent whitespace-nowrap text-center select-none leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
          PsyCodes Lab
        </h2>

        {/* Client-attracting subtext beneath title */}
        <div className="mt-4 sm:mt-6 flex flex-col items-center gap-2 max-w-2xl px-4">
          <p className="text-xs sm:text-base text-slate-400 font-sans tracking-wide">
            Scroll to explore our production-ready systems, custom engines, and scalable digital solutions &darr;
          </p>
        </div>
      </div>

      {/* Foreground Content: Cards positioned below the initial full-screen view that scroll over the sticky background */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full mt-0 pt-24 sm:pt-36 pb-40">
        {/* 3 Showcase Projects */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {LAB_SHOWCASE_PROJECTS.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.06} amount={0.08}>
              <div
                className="rounded-2xl bg-[#0e131d]/90 backdrop-blur-md border border-surface-border p-6 sm:p-8 lg:p-10 hover:border-slate-500/60 transition-all duration-300 shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
              >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-[11px] font-mono tracking-wider text-primary uppercase font-medium">
                      {project.badge}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-mono text-text-subtle mb-1">
                      {project.labTag}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-text-muted leading-relaxed">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 py-3 border-y border-surface-border-subtle">
                    <div>
                      <div className="text-[11px] font-mono text-text-subtle uppercase">
                        {project.stat1Label}
                      </div>
                      <div className="font-mono text-base font-semibold text-white mt-0.5">
                        {project.stat1Value}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-text-subtle uppercase">
                        {project.stat2Label}
                      </div>
                      <div className="font-mono text-base font-semibold text-white mt-0.5">
                        {project.stat2Value}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-surface-border text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      to={project.ctaHref}
                      className="inline-flex items-center gap-2 text-xs font-mono text-white hover:text-primary transition-colors group"
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative aspect-video rounded-xl bg-slate-900/80 border border-surface-border overflow-hidden group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeLabSection;