import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '../../components/common/SEO';

export const TermsOfServicePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#080C18] text-white pt-28 pb-24">
      <SEO
        title="Terms of Service | PsyCodes Studio"
        description="Terms governing the use of the PsyCodes Studio website, Arcade prototypes, and project inquiries."
        url="https://www.psycodestudio.tech/terms"
      />

      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <span className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 block mb-3">
          LEGAL
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-white mb-4">
          Terms of Service
        </h1>
        <p className="font-mono text-xs text-slate-400 mb-12 pb-8 border-b border-white/[0.08]">
          Last updated: December 2026 · PsyCodes Studio (Karachi, Pakistan)
        </p>

        <div className="space-y-8 font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">1. Website Use</h2>
            <p>
              By accessing psycodestudio.tech, you agree to use the site and its interactive Arcade experiences lawfully and without attempting to disrupt infrastructure, scrape protected endpoints, or bypass access controls.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">2. Project Inquiries &amp; Engagements</h2>
            <p>
              Submitting an inquiry through our Contact page does not create a binding service contract. Scope, deliverables, timelines, fees, and intellectual property ownership for client projects are governed by a separate written agreement signed by both parties.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">3. Intellectual Property</h2>
            <p>
              All PsyCodes Studio branding, logos, original visual assets, source code, and Arcade games showcased on this website remain the intellectual property of PsyCodes Studio unless expressly stated otherwise.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">4. Limitation of Liability</h2>
            <p>
              This website and any browser-based prototypes are provided on an &ldquo;as is&rdquo; basis. PsyCodes Studio is not liable for indirect or incidental damages arising from temporary unavailability or third-party service interruptions.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">5. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{' '}
              <a href="mailto:psycodestech@gmail.com" className="text-[#00DDEB] hover:underline">
                psycodestech@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
