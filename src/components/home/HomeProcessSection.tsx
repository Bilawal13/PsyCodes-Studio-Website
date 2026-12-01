import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Compass, PenTool, Code2, Rocket, TrendingUp } from 'lucide-react';

interface DeliveryStage {
  number: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
}

const DELIVERY_STAGES: DeliveryStage[] = [
  {
    number: '01',
    title: 'Discover',
    tagline: 'Understand the vision.',
    description:
      'We learn about your goals, audience, requirements, and constraints before defining a clear project direction.',
    icon: <Compass className="w-4 h-4" />,
  },
  {
    number: '02',
    title: 'Design',
    tagline: 'Shape the experience.',
    description:
      'We plan the structure, user experience, and visual direction before moving into development.',
    icon: <PenTool className="w-4 h-4" />,
  },
  {
    number: '03',
    title: 'Develop',
    tagline: 'Bring it to life.',
    description:
      'We build the product, integrate its core features, and refine it through continuous feedback.',
    icon: <Code2 className="w-4 h-4" />,
  },
  {
    number: '04',
    title: 'Deploy',
    tagline: 'Ready for the real world.',
    description:
      'We test, prepare, and launch your product with the necessary infrastructure and deployment setup.',
    icon: <Rocket className="w-4 h-4" />,
  },
  {
    number: '05',
    title: 'Evolve',
    tagline: 'Improve and grow.',
    description:
      'We help maintain, refine, and improve your product as your requirements and audience grow.',
    icon: <TrendingUp className="w-4 h-4" />,
  },
];

/**
 * HomeProcessSection — Redesigned Five-Stage Delivery Framework
 * Clean editorial vertical timeline with oversized stage typography,
 * a continuous scroll-linked progression rail, and customer-friendly copy.
 */
export const HomeProcessSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#080C18] border-b border-white/[0.07] overflow-hidden text-left"
    >
      {/* Restrained Atmospheric Ambient Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 w-[520px] h-[420px] rounded-full bg-[#4263EB]/[0.07] blur-[150px] -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 left-0 w-[440px] h-[360px] rounded-full bg-[#7957D5]/[0.06] blur-[140px] -z-10"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 w-full">
        {/* ================= A. EDITORIAL SECTION INTRODUCTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 block mb-4">
              HOW WE WORK
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.06] text-white">
              From first idea to{' '}
              <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                what comes next.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="font-sans text-base sm:text-lg text-slate-400 leading-relaxed max-w-lg font-normal">
              Every project follows a thoughtful process that keeps the work focused, collaborative, and moving forward.
            </p>
          </div>
        </div>

        {/* ================= B. CONTINUOUS FIVE-STAGE EDITORIAL TIMELINE ================= */}
        <div ref={timelineRef} className="relative">
          {/* Continuous Vertical Connecting Rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-px bg-white/[0.08]"
          />
          {/* Scroll-Linked Illuminated Progression Line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduceMotion ? 1 : railScaleY,
              transformOrigin: 'top',
            }}
            className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-px bg-gradient-to-b from-[#4263EB] via-[#00DDEB] to-[#7957D5]"
          />

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {DELIVERY_STAGES.map((stage, idx) => (
              <motion.article
                key={stage.number}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative pl-10 sm:pl-14 lg:pl-16 py-9 sm:py-11 lg:py-12 transition-colors duration-300 hover:bg-white/[0.018]"
              >
                {/* Timeline Stage Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-[6px] sm:left-[10px] top-11 sm:top-13 w-[11px] h-[11px] rounded-full bg-[#080C18] border-2 border-white/25 group-hover:border-[#00DDEB] group-hover:bg-[#00DDEB]/20 transition-colors duration-300"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center">
                  {/* Stage Number */}
                  <div className="lg:col-span-2 flex items-center gap-3">
                    <span className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-none text-white/15 group-hover:text-[#00DDEB] transition-colors duration-300 select-none">
                      {stage.number}
                    </span>
                  </div>

                  {/* Stage Title & Tagline */}
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight group-hover:text-white transition-colors">
                      {stage.title}
                    </h3>
                    <p className="font-mono text-xs sm:text-[13px] text-[#6D8BFF] group-hover:text-[#00DDEB] transition-colors mt-1.5">
                      {stage.tagline}
                    </p>
                  </div>

                  {/* Concise Customer-Facing Description */}
                  <div className="lg:col-span-5">
                    <p className="font-sans text-sm sm:text-base text-slate-400 group-hover:text-slate-300 leading-relaxed transition-colors max-w-xl">
                      {stage.description}
                    </p>
                  </div>

                  {/* Minimalist Stage Icon */}
                  <div className="hidden lg:flex lg:col-span-1 justify-end">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] group-hover:border-[#00DDEB]/40 group-hover:text-[#00DDEB] text-slate-400 flex items-center justify-center transition-all duration-300">
                      {stage.icon}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeProcessSection;
