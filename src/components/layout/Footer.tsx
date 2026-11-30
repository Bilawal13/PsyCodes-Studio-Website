import React from 'react';
import { Link } from 'react-router-dom';

const LOGO_IMG = '/assets/logo/psycodes_new_logo_hd.png';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-20 w-full bg-[#0b0416] border-t border-surface-border-subtle py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                alt="PsyCodes Studio"
                className="w-8 h-8 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.35)] transition-transform duration-300 group-hover:scale-105"
                src={LOGO_IMG}
              />
              <span className="font-display font-semibold text-base text-white group-hover:text-cyan-200 transition-colors">PsyCodes Studio</span>
            </Link>
            <p className="text-xs font-mono text-text-subtle tracking-wider uppercase">Code • Create • Automate</p>
            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              Digital engineering practice developing thoughtful intelligent systems, scalable cloud software, and interactive platforms.
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">Services</span>
            <div className="flex flex-col gap-2 text-sm text-text-muted">
              <Link className="hover:text-white transition-colors" to="/services/development">Development &amp; Engineering</Link>
              <Link className="hover:text-white transition-colors" to="/services/ai-automation">AI Solutions &amp; Automation</Link>
              <Link className="hover:text-white transition-colors" to="/services/content-media">Content Creation &amp; AI Media</Link>
              <Link className="hover:text-white transition-colors" to="/services/design-branding">Design &amp; Branding</Link>
              <Link className="hover:text-white transition-colors" to="/services/devops-cloud">DevOps &amp; Cloud Solutions</Link>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">Company</span>
            <div className="flex flex-col gap-2 text-sm text-text-muted">
              <Link className="hover:text-white transition-colors" to="/about">Manifesto &amp; Value</Link>
              <Link className="hover:text-white transition-colors" to="/lab">PsyCodes Lab</Link>
              <Link className="hover:text-white transition-colors" to="/about">Our Team</Link>
              <Link className="hover:text-white transition-colors" to="/arcade">Arcade</Link>
              <Link className="hover:text-white transition-colors" to="/contact">Contact</Link>
            </div>
          </div>

          {/* Connect Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">Connect</span>
            <div className="flex flex-col gap-2 text-sm text-text-muted">
              <a className="hover:text-white transition-colors" href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="hover:text-white transition-colors" href="https://discord.com" target="_blank" rel="noopener noreferrer">Discord</a>
              <a className="hover:text-white transition-colors" href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="hover:text-white transition-colors" href="https://twitter.com" target="_blank" rel="noopener noreferrer">X / Twitter</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-surface-border-subtle flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-subtle">
          <p>© 2025 PsyCodes Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link className="hover:text-text-muted transition-colors" to="/about">Privacy Policy</Link>
            <Link className="hover:text-text-muted transition-colors" to="/about">Terms of Service</Link>
            <Link className="hover:text-text-muted transition-colors" to="/contact">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;