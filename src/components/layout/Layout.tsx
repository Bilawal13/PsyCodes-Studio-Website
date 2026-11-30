import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const footerWrapRef = useRef<HTMLDivElement>(null);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  // Instant scroll reset to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setIsFooterVisible(false);
  }, [location.pathname]);

  // Smoothly hide the bottom progressive blur as soon as the footer enters the viewport
  useEffect(() => {
    const target = footerWrapRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="bg-background font-sans text-text-main antialiased min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="relative z-10 w-full bg-background min-h-screen flex-1 pt-0">
        {children || <Outlet />}
      </main>
      <div ref={footerWrapRef}>
        <Footer />
      </div>

      {/* Subtle Progressive Bottom-Edge Viewport Blur (single GPU-composited pass, fades cleanly at footer) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28 sm:h-36 transition-opacity duration-500 ease-out will-change-opacity ${
          isFooterVisible ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <div
          className="absolute inset-0 backdrop-blur-[4px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0) 100%)',
          }}
        />
        {/* Whisper-soft obsidian bottom vignette for seamless blending */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/55 via-[#080C18]/15 to-transparent" />
      </div>
    </div>
  );
};
export default Layout;
