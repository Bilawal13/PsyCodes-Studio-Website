import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LOGO_IMG = '/assets/logo/psycodes_new_logo_hd.png';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();

  // Restore visibility and close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setIsVisible(true);
    lastScrollY.current = window.scrollY;
  }, [location.pathname]);

  // Minimize on scroll down, reappear on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show at top of page
      if (currentScrollY <= 40) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // If mobile menu open, stay visible
      if (mobileMenuOpen) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollY.current;

      if (delta > 8) {
        // Scrolling down -> minimize navbar out of view
        setIsVisible(false);
      } else if (delta < -8) {
        // Scrolling up -> reappear in view
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Lab', path: '/lab' },
    { name: 'Arcade', path: '/arcade' },
    { name: 'Manifesto', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isCurrentActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    if (path === '/lab') {
      return location.pathname.startsWith('/lab') || location.pathname.startsWith('/projects');
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 pt-3 sm:pt-4 px-4 sm:px-6 lg:px-8 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        {/* Left: Studio Name & Brand Logo (Outside the glass panel) */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <img
            alt="PsyCodes Studio"
            className="w-9 h-9 object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-transform duration-300 group-hover:scale-105"
            src={LOGO_IMG}
          />
          <div className="flex items-center gap-1.5">
            <span className="font-display font-semibold text-lg text-white tracking-tight group-hover:text-cyan-200 transition-colors">PsyCodes</span>
            <span className="text-xs uppercase px-2 py-0.5 rounded bg-surface-card border border-surface-border text-text-muted font-mono tracking-wider">
              Studio
            </span>
          </div>
        </Link>

        {/* Center: Glass Panel strictly enclosing Home through Contact */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-5 py-2 rounded-full glass-panel">
          {navLinks.map((link) => {
            const active = isCurrentActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-1.5 text-sm font-medium transition-colors rounded-full ${
                  active
                    ? 'text-white bg-white/10 font-semibold shadow-sm'
                    : 'text-text-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Start a Project CTA & Mobile Menu Toggle (Outside the glass panel) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white text-slate-900 font-sans text-sm font-semibold hover:bg-slate-100 transition-colors shadow-sm"
          >
            Start a Project
          </Link>

          {/* Mobile menu trigger */}
          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg bg-surface-card border border-surface-border text-text-muted hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Glass Panel) */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel max-w-7xl mx-auto mt-2 rounded-2xl px-6 py-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => {
            const active = isCurrentActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium py-2 transition-colors border-b border-white/5 flex items-center justify-between ${
                  active ? 'text-primary font-semibold' : 'text-text-muted hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
              </Link>
            );
          })}
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 w-full text-center py-2.5 rounded-lg bg-white text-slate-900 font-sans text-sm font-semibold hover:bg-slate-100 transition-colors"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
};
export default Navbar;