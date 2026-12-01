import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Globe, Smartphone, Cpu, Workflow, Cloud, Sparkles } from 'lucide-react';

const VALUE_STATEMENTS = [
  {
    number: '01',
    title: 'Build Something New',
    description:
      'Turn an idea into a website, application, SaaS platform, or custom digital product.',
  },
  {
    number: '02',
    title: 'Work Smarter',
    description:
      'Reduce repetitive work through intelligent automation and AI-powered solutions.',
  },
  {
    number: '03',
    title: 'Create Better Experiences',
    description:
      'Build engaging digital experiences that make products and brands stand out.',
  },
  {
    number: '04',
    title: 'Keep Moving Forward',
    description:
      'Improve, maintain, and evolve digital products as business needs change.',
  },
];

const ECOSYSTEM_NODES = [
  { label: 'Web Platforms', icon: Globe, position: 'top-3 left-3 sm:top-5 sm:left-5' },
  { label: 'AI Solutions', icon: Cpu, position: 'top-3 right-3 sm:top-5 sm:right-5' },
  { label: 'Automation', icon: Workflow, position: 'bottom-16 left-3 sm:bottom-20 sm:left-5' },
  { label: 'Cloud & DevOps', icon: Cloud, position: 'bottom-3 left-3 sm:bottom-5 sm:left-5' },
];

/**
 * HomeManifestoSection — Section 2: Digital Product Value & Ecosystem
 * Intentional two-column editorial composition pairing four honest value statements
 * with a layered Digital Product Ecosystem visual using authentic PsyCodes assets.
 */
export const HomeManifestoSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="manifesto"
      className="relative w-full min-h-screen flex flex-col justify-center py-16 sm:py-20 bg-[#080C18] border-b border-white/[0.07] text-left overflow-hidden"
    >
      {/* Restrained Atmospheric Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[560px] h-[420px] rounded-full bg-gradient-to-tr from-[#4263EB]/12 via-[#00DDEB]/8 to-[#7957D5]/10 blur-[150px] -z-10"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ================= LEFT COLUMN: HEADLINE + 4 VALUE STATEMENTS ================= */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 block mb-4">
                WHAT WE ENABLE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.15rem] font-bold tracking-[-0.035em] text-white leading-[1.07]">
                We turn ambitious ideas into{' '}
                <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                  digital experiences
                </span>{' '}
                that move businesses forward.
              </h2>
              <p className="font-sans text-base sm:text-lg text-slate-400 leading-relaxed font-normal mt-5 max-w-xl">
                From custom software and mobile applications to intelligent automation and digital experiences, we help businesses turn complex ideas into practical, thoughtfully engineered solutions.
              </p>
            </div>

            {/* Four Editorial Value Statements (No oversized rounded cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-white/[0.08]">
              {VALUE_STATEMENTS.map((item) => (
                <div key={item.number} className="group flex flex-col gap-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#00DDEB]">
                      {item.number}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-sans text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT COLUMN: DIGITAL PRODUCT ECOSYSTEM VISUAL ================= */}
          <div className="lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full aspect-[4/3] sm:aspect-[16/12] rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0C1224] to-[#080C18] border border-white/[0.09] p-5 sm:p-8 overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] flex items-center justify-center group"
            >
              {/* Subtle Architectural Hairline Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                }}
              />

              {/* Delicate Connecting Lines from Central Product Interface to Ecosystem Nodes */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 450"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
                fill="none"
              >
                <path d="M 110 42 Q 190 95 250 155" stroke="url(#eco-line)" strokeWidth="1" strokeDasharray="3 4" />
                <path d="M 490 42 Q 410 95 355 155" stroke="url(#eco-line)" strokeWidth="1" strokeDasharray="3 4" />
                <path d="M 105 320 Q 180 300 230 275" stroke="url(#eco-line)" strokeWidth="1" strokeDasharray="3 4" />
                <path d="M 115 410 Q 210 385 280 330" stroke="url(#eco-line)" strokeWidth="1" strokeDasharray="3 4" />
                <defs>
                  <linearGradient id="eco-line" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00DDEB" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#4263EB" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Central Floating Product Interface (Authentic PsyCodes Visual) */}
              <div className="relative z-10 w-[82%] sm:w-[76%] aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-[#080C18] shadow-[0_24px_60px_rgba(0,0,0,0.85)] -translate-x-2 sm:-translate-x-4">
                {/* Minimal Window Header Chrome */}
                <div className="flex items-center justify-between px-3.5 py-2 bg-[#101426]/95 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/15" />
                    <span className="w-2 h-2 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
                    Digital Product Core
                  </span>
                  <Sparkles className="w-3 h-3 text-[#00DDEB]" />
                </div>

                <div className="relative w-full h-full">
                  <img
                    src="/assets/images/mockups/psycodes_macbook_obsidian.jpg"
                    alt="PsyCodes Studio interconnected digital product interface"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080C18]/65 via-transparent to-transparent"
                  />
                </div>
              </div>

              {/* Companion Floating Mobile Application Frame (Authentic FitLyfe Screen) */}
              <div className="relative sm:absolute sm:right-6 sm:bottom-6 z-20 hidden sm:block w-[112px] md:w-[126px] aspect-[9/17] rounded-[18px] overflow-hidden border border-[#00DDEB]/40 bg-[#080C18] shadow-[0_20px_50px_rgba(0,0,0,0.9)] group-hover:-translate-y-1 transition-transform duration-500 ease-out motion-reduce:transition-none">
                <img
                  src="/assets/projects/fitlyfe/dashboard_summary.jpg"
                  alt="Cross-platform mobile application interface"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-2 inset-x-2 px-2 py-1 rounded-lg bg-[#080C18]/85 border border-white/10 flex items-center justify-center gap-1">
                  <Smartphone className="w-2.5 h-2.5 text-[#00DDEB]" />
                  <span className="font-mono text-[8px] text-white/90">Mobile</span>
                </div>
              </div>

              {/* Connected Ecosystem Capability Pills */}
              {ECOSYSTEM_NODES.map(({ label, icon: Icon, position }) => (
                <div
                  key={label}
                  className={`absolute ${position} z-20 hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#080C18]/90 border border-white/10 text-[11px] font-mono text-slate-200 shadow-lg`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#00DDEB]" />
                  <span>{label}</span>
                </div>
              ))}

              {/* Mobile Compact Capability Strip */}
              <div className="sm:hidden absolute bottom-3 inset-x-3 z-20 flex flex-wrap justify-center gap-1.5">
                {['Web', 'Mobile', 'AI', 'Automation', 'Cloud'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-[#080C18]/90 border border-white/10 text-[10px] font-mono text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeManifestoSection;
