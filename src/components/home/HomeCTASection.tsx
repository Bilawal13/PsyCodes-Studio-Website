import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const HomeCTASection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center py-20 sm:py-24 bg-background" id="contact-studio">
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center w-full my-auto">
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08] max-w-3xl">
          Have an idea? Let&apos;s build something{' '}
          <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
            extraordinary.
          </span>
        </h2>
        <p className="font-sans text-base sm:text-lg lg:text-xl text-slate-400 max-w-xl mx-auto mt-6 leading-relaxed">
          Whether you are architecting a new AI system, building a SaaS platform, or creating an interactive 3D product, we are ready to partner.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-white text-slate-900 font-sans text-sm font-semibold hover:bg-slate-100 transition-colors shadow-sm"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/lab"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-surface-card border border-surface-border text-white text-sm font-medium hover:border-slate-600 transition-colors"
          >
            <span>Explore PsyCodes Lab</span>
          </Link>
        </div>
        <div className="mt-12 sm:mt-16 pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-text-subtle border-t border-surface-border-subtle w-full">
          <span>DIRECT FOUNDER COLLABORATION</span>
          <span>•</span>
          <span>FULL IP OWNERSHIP</span>
          <span>•</span>
          <span>TRANSPARENT ITERATION</span>
        </div>
      </div>
    </section>
  );
};
export default HomeCTASection;