import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Palette,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';
import { STUDIO_TEAM } from '../../data/studioData';

const LOGO_EMBLEM = '/assets/logo/psycodes_new_logo_hd.png';

const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Thoughtful Engineering',
    description:
      'We focus on building maintainable, practical solutions rather than adding complexity for its own sake.',
    icon: Code2,
  },
  {
    number: '02',
    title: 'Design Meets Technology',
    description:
      'We bring visual creativity and technical implementation together, creating products that work well and feel well considered.',
    icon: Palette,
  },
  {
    number: '03',
    title: 'Direct Collaboration',
    description:
      'Clear communication and shared understanding help keep projects aligned from the initial idea through delivery.',
    icon: MessageSquare,
  },
  {
    number: '04',
    title: 'Beyond the Launch',
    description:
      'A digital product is not finished simply because it goes live. We can help refine, maintain, and improve it as requirements evolve.',
    icon: TrendingUp,
  },
];

/**
 * HomeWhyUsSection — Redesigned Studio Identity & Differentiators
 * Honest, editorial positioning using verified PsyCodes branding & team assets.
 * Removes stock portraits, fabricated team sizes, and rainbow neon cards.
 */
export const HomeWhyUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#090B14] border-b border-white/[0.07] text-left overflow-hidden"
    >
      {/* Subtle Studio Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[620px] h-[360px] rounded-full bg-gradient-to-tr from-[#4263EB]/10 via-[#7957D5]/10 to-[#00DDEB]/8 blur-[150px] -z-10"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 w-full">
        {/* ================= SECTION HEADER ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 sm:mb-18">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 block mb-4">
              WHY PSYCODES
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] text-white leading-[1.06]">
              Built for{' '}
              <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                ambitious founders
              </span>{' '}
              and businesses ready to move forward.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="font-sans text-base sm:text-lg text-slate-400 leading-relaxed font-normal max-w-lg">
              Whether you&apos;re starting with an idea, improving an existing product, or looking for a reliable development partner, we bring design thinking and engineering together to help you make it happen.
            </p>
          </div>
        </div>

        {/* ================= FEATURED STUDIO IDENTITY COMPOSITION ================= */}
        <div className="relative rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E1428] to-[#080C18] border border-white/[0.09] p-8 sm:p-10 lg:p-14 mb-16 sm:mb-20 overflow-hidden shadow-[0_28px_70px_-20px_rgba(0,0,0,0.8)]">
          {/* Top hairline highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#00DDEB]/45 to-transparent"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Brand Emblem + Honest Studio Statement + CTA */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={LOGO_EMBLEM}
                  alt="PsyCodes Studio Emblem"
                  loading="lazy"
                  className="w-10 h-10 object-contain drop-shadow-[0_0_16px_rgba(0,221,235,0.35)]"
                />
                <div className="h-5 w-px bg-white/15" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
                  PsyCodes Studio
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-[-0.03em] leading-[1.12]">
                  Small enough to care. Capable enough to build.
                </h3>
                <p className="font-sans text-base text-slate-300 leading-relaxed mt-4 max-w-xl font-normal">
                  We value clear communication, thoughtful decisions, and building solutions that make sense beyond the launch date.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white text-[#080C18] hover:bg-slate-100 font-mono text-xs uppercase tracking-wider font-bold transition-colors group"
                >
                  <span>Get to know the studio</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: Authentic Studio Roster Preview (Verified Members Only) */}
            <div className="lg:col-span-5 flex flex-col gap-5 lg:border-l lg:border-white/[0.08] lg:pl-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                The People You Work With
              </span>

              <div className="flex flex-col gap-3.5">
                {STUDIO_TEAM.map((member) => (
                  <Link
                    key={member.id}
                    to="/about#team"
                    className="group/member flex items-center gap-4 p-3 rounded-2xl bg-[#080C18]/75 border border-white/[0.07] hover:border-[#00DDEB]/40 transition-colors"
                  >
                    <img
                      src={member.portrait}
                      alt={member.name}
                      loading="lazy"
                      className="w-12 h-12 rounded-xl object-cover object-top border border-white/15 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-sm sm:text-base font-bold text-white group-hover/member:text-[#00DDEB] transition-colors truncate">
                        {member.name}
                      </div>
                      <div className="font-mono text-[11px] text-slate-400 truncate mt-0.5">
                        {member.role}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Subtle Psycho Mascot Signature Detail */}
          <img
            src="/assets/mascot/psy_peeking.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none hidden xl:block absolute -bottom-2 right-6 w-20 opacity-25"
          />
        </div>

        {/* ================= FOUR MEANINGFUL DIFFERENTIATORS (EDITORIAL GRID) ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-2">
          {DIFFERENTIATORS.map(({ number, title, description, icon: Icon }) => (
            <div
              key={number}
              className="group pt-7 border-t border-white/[0.08] hover:border-[#00DDEB]/40 transition-colors duration-300 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#00DDEB]">
                  {number}
                </span>
                <Icon className="w-4 h-4 text-slate-500 group-hover:text-[#00DDEB] transition-colors" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                {title}
              </h3>

              <p className="font-sans text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg font-normal">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeWhyUsSection;
