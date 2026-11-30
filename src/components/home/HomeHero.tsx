import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * HeroDustMotes - Gentle, ambient upward-floating dust motes.
 * Drifts softly from the bottom of the hero up towards the middle / slightly below the middle line.
 */
const HeroDustMotes: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    interface DustMote {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      swaySpeed: number;
      swayRange: number;
      swayOffset: number;
      maxHeightRatio: number; // Ceiling ratio (between 0.44 and 0.54, below or at the middle line)
      opacity: number;
      maxOpacity: number;
      color: string;
    }

    const COUNT = 50;
    const motes: DustMote[] = [];

    const createMote = (isInitial = false): DustMote => {
      const maxHeightRatio = 0.44 + Math.random() * 0.12; // 0.44 - 0.56 (middle or a little below middle)
      const ceilingY = height * maxHeightRatio;
      const initialY = isInitial
        ? ceilingY + Math.random() * (height - ceilingY)
        : height + Math.random() * 30;

      const isCyan = Math.random() > 0.6;
      const color = isCyan ? 'rgba(56, 189, 248,' : 'rgba(240, 246, 255,';

      return {
        x: Math.random() * width,
        y: initialY,
        radius: 0.8 + Math.random() * 1.8,
        speedY: 0.25 + Math.random() * 0.45,
        swaySpeed: 0.006 + Math.random() * 0.012,
        swayRange: 14 + Math.random() * 22,
        swayOffset: Math.random() * Math.PI * 2,
        maxHeightRatio,
        opacity: 0,
        maxOpacity: 0.2 + Math.random() * 0.45,
        color,
      };
    };

    for (let i = 0; i < COUNT; i++) {
      motes.push(createMote(true));
    }

    let time = 0;
    let isVisible = true;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
            },
            { threshold: 0.01 }
          )
        : null;

    if (observer) observer.observe(canvas);

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible || document.hidden) return;

      time += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y -= m.speedY;

        const ceilingY = height * m.maxHeightRatio;
        const totalDistance = height - ceilingY;
        const currentDistance = m.y - ceilingY;
        const progress = Math.max(0, Math.min(1, 1 - currentDistance / totalDistance)); // 0 at bottom, 1 at ceiling

        // Smooth fade-in from bottom and graceful fade-out as it approaches the middle line
        if (progress < 0.2) {
          m.opacity = (progress / 0.2) * m.maxOpacity;
        } else if (progress > 0.65) {
          m.opacity = Math.max(0, (1 - (progress - 0.65) / 0.35) * m.maxOpacity);
        } else {
          m.opacity = m.maxOpacity;
        }

        // Horizontal sinusoidal drift
        const swayX = m.x + Math.sin(time * m.swaySpeed + m.swayOffset) * m.swayRange;

        // Soft outer halo (replaces CPU-heavy ctx.shadowBlur for 10x faster rendering)
        ctx.beginPath();
        ctx.arc(swayX, m.y, m.radius * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `${m.color} ${m.opacity * 0.24})`;
        ctx.fill();

        // Crisp luminous core
        ctx.beginPath();
        ctx.arc(swayX, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${m.color} ${m.opacity})`;
        ctx.fill();

        // Respawn if reached ceiling or faded out near top
        if (m.y <= ceilingY || (m.opacity <= 0.005 && progress > 0.6)) {
          motes[i] = createMote(false);
        }
      }
    };

    render();

    return () => {
      if (observer) observer.disconnect();
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

/**
 * HomeHero - Obsidian Engineering Minimalist Hero Section.
 * Configured as a full-screen hero experience (min-h-screen) with interactive mouse parallax logo
 * and ambient dust motes floating from the bottom up to the middle line.
 */
export const HomeHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);

  // Normalized motion values (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for buttery-smooth 60fps response without jitter
  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Positional parallax offsets (subtle translation based on cursor location)
  const translateX = useTransform(smoothX, [-1, 1], [-26, 26]);
  const translateY = useTransform(smoothY, [-1, 1], [-26, 26]);

  // Subtle 3D angular tilt for depth
  const rotateX = useTransform(smoothY, [-1, 1], [12, -12]);
  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const yPct = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-surface-border-subtle overflow-hidden"
    >
      {/* Ambient Upward Floating Dust Motes */}
      <HeroDustMotes />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-left w-full my-auto flex flex-col justify-between gap-10 sm:gap-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.h1
              initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.05]"
            >
              <span className="bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
                We engineer ideas into{' '}
              </span>
              <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
                digital experiences.
              </span>
            </motion.h1>

            <p className="font-sans text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed font-normal">
              From intelligent AI solutions to scalable software and immersive interactive experiences, we turn ambitious ideas into robust, high-performance digital products.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/lab"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover transition-colors shadow-sm"
              >
                <span>Explore PsyCodes Lab</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-surface-card border border-surface-border text-white text-sm font-medium hover:border-slate-600 transition-colors"
              >
                <span>Contact Studio</span>
              </Link>
            </div>

            {/* Minimalist Studio Attributes */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-surface-border-subtle max-w-lg">
              <div>
                <div className="text-white font-display font-medium text-base">Architecture-first</div>
                <div className="text-xs text-text-subtle mt-0.5">Reliable &amp; modular</div>
              </div>
              <div>
                <div className="text-white font-display font-medium text-base">Zero-latency</div>
                <div className="text-xs text-text-subtle mt-0.5">High-velocity systems</div>
              </div>
              <div>
                <div className="text-white font-display font-medium text-base">Full-lifecycle</div>
                <div className="text-xs text-text-subtle mt-0.5">Concept to cloud scale</div>
              </div>
            </div>
          </div>

          {/* Right Column: HD Interactive Floating Transparent Logo */}
          <div className="lg:col-span-5 flex items-center justify-center relative select-none">
            {/* Ambient Cyan Aura matching the logo core */}
            <motion.div
              style={{ x: translateX, y: translateY }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary/20 blur-[90px] pointer-events-none -z-10"
            />

            {/* Interactive 3D Spring Floating Logo */}
            <motion.div
              style={{
                x: translateX,
                y: translateY,
                rotateX,
                rotateY,
                transformPerspective: 1000,
              }}
              className="relative flex items-center justify-center will-change-transform"
            >
              <img
                src="/assets/logo/psycodes_hero_logo_hd.png"
                alt="PsyCodes Studio Emblem"
                className="w-72 sm:w-84 md:w-96 lg:w-[420px] max-w-full aspect-square object-contain drop-shadow-[0_20px_40px_rgba(14,165,233,0.35)]"
                draggable={false}
              />
            </motion.div>
          </div>
        </div>

        {/* Studio Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-7 rounded-xl bg-surface-card/60 border border-surface-border-subtle">
          <div>
            <div className="text-2xl sm:text-3xl font-display font-semibold text-white">4 Core Labs</div>
            <div className="text-xs text-text-muted mt-1 font-mono">AI, SaaS, Games, Mobile</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-display font-semibold text-white">&lt; 40ms</div>
            <div className="text-xs text-text-muted mt-1 font-mono">Optimized Response Target</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-display font-semibold text-white">Multi-Platform</div>
            <div className="text-xs text-text-muted mt-1 font-mono">Web, Native &amp; Real-time 3D</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-display font-semibold text-white">End-to-End</div>
            <div className="text-xs text-text-muted mt-1 font-mono">Product Strategy to Scale</div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HomeHero;
