import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ViewportVideo } from '../common/ViewportVideo';

/**
 * HomeManifestoSection - Section 2: STUDIO MANIFESTO & CLIENT VALUE
 * Configured as a full-viewport experience (min-h-screen) with liquid glass cards and Spline 3D background.
 */
export const HomeManifestoSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center py-20 sm:py-24 bg-[#090A0C] border-b border-surface-border-subtle text-left overflow-hidden" id="manifesto">
      {/* Background High-Definition Liquid Glass 3D Loop - Viewport-gated for zero offscreen decode overhead */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0 flex items-center justify-center"
        style={{ contain: 'strict' }}
      >
        <ViewportVideo
          src="/assets/video/liquid_glass_loop.mp4"
          type="video/mp4"
          className="w-full h-full min-w-full min-h-full object-cover opacity-75 pointer-events-none"
        />
        {/* Top and bottom subtle blend gradients so horizontal width stays 100% full-bleed */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, #090A0C 0%, rgba(9,10,12,0.18) 18%, rgba(9,10,12,0.18) 82%, #090A0C 100%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Editorial Value Proposition */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
              We help businesses elevate their value through web development, custom software development &amp; consulting services.
            </h2>
            <p className="font-sans text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
              We bridge the gap between creative visual mastery and rigorous engineering discipline. Whether architecting cloud software from ground zero or modernizing existing multi-platform architectures, our consultative execution accelerates time-to-market without incurring architectural debt.
            </p>

            {/* Founder Card - Liquid Glass Card */}
            <div className="p-6 rounded-2xl liquid-glass-card flex items-start gap-4">
              <div className="liquid-glass-sheen" />
              <div className="liquid-glass-lip" />
              <div className="relative z-10 flex items-start gap-4">
                <CheckCircle2 className="text-primary w-6 h-6 shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-medium text-sm mb-1">Direct Founder &amp; Architect Involvement</div>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Every client engagement receives active hands-on technical governance, transparent weekly milestone check-ins, and clean intellectual property handoff.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: High-Impact Metrics & Trust */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Metric Card 1: 99% - Liquid Glass Card */}
            <div className="p-7 sm:p-8 rounded-2xl liquid-glass-card group">
              <div className="liquid-glass-sheen" />
              <div className="liquid-glass-lip" />
              <div className="relative z-10">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight">99%</span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-primary/10 border border-primary/20 text-primary font-medium">
                    Client Endorsement
                  </span>
                </div>
                <div className="text-base font-medium text-white mb-1">Satisfied Customers</div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Of customers recommend awesome services. We build deep, multi-year product partnerships built on technical trust and undeniable reliability.
                </p>
              </div>
            </div>

            {/* Metric Card 2: 200+ - Liquid Glass Card */}
            <div className="p-7 sm:p-8 rounded-2xl liquid-glass-card group">
              <div className="liquid-glass-sheen" />
              <div className="liquid-glass-lip" />
              <div className="relative z-10">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight">200+</span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 border border-white/10 text-text-muted font-medium">
                    Delivered Scope
                  </span>
                </div>
                <div className="text-base font-medium text-white mb-1">Projects Completed</div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Successfully completed projects, brand strategy, and scalable technical architecture across web, mobile, SaaS, and 3D simulation runtimes.
                </p>
              </div>
            </div>

            {/* Metric Card 3: 5+ Years - Liquid Glass Card */}
            <div className="p-7 sm:p-8 rounded-2xl liquid-glass-card group">
              <div className="liquid-glass-sheen" />
              <div className="liquid-glass-lip" />
              <div className="relative z-10">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight">5+ Years</span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 border border-white/10 text-text-muted font-medium">
                    Continuous R&amp;D
                  </span>
                </div>
                <div className="text-base font-medium text-white mb-1">Engineering Excellence &amp; Digital Innovation</div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Dedicated to continuous craft refinement, mastering emerging AI models, high-performance distributed systems, and real-time graphics technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HomeManifestoSection;
