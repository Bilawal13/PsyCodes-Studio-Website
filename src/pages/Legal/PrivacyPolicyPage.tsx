import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '../../components/common/SEO';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#080C18] text-white pt-28 pb-24">
      <SEO
        title="Privacy Policy | PsyCodes Studio"
        description="How PsyCodes Studio collects, uses, and protects project inquiry and newsletter information."
        url="https://www.psycodestudio.tech/privacy"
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
          Privacy Policy
        </h1>
        <p className="font-mono text-xs text-slate-400 mb-12 pb-8 border-b border-white/[0.08]">
          Last updated: December 2026 · PsyCodes Studio (Karachi, Pakistan)
        </p>

        <div className="space-y-8 font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">1. Information We Collect</h2>
            <p>
              When you submit a project inquiry or subscribe to updates on psycodestudio.tech, we collect only the details you voluntarily provide—such as your name, email address, optional budget range, project subject, and project description.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">2. How We Use Your Information</h2>
            <p>
              We use your submitted information solely to review your project request, respond to your inquiry, send an inquiry confirmation receipt, and—if you explicitly subscribed—share occasional studio updates. We never sell or rent your personal data to third parties.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">3. Data Storage &amp; Security</h2>
            <p>
              Inquiry and subscription records are stored in Supabase PostgreSQL protected by Row Level Security (RLS), restricting access strictly to authorized PsyCodes Studio administrators. Transactional inquiry emails are dispatched server-side.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">4. Local Browser Storage</h2>
            <p>
              We use lightweight browser storage only for functional preferences such as theme preference and recently played Arcade titles. No third-party advertising trackers are loaded.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-white">5. Your Rights &amp; Contact</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information at any time by emailing{' '}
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

export default PrivacyPolicyPage;
