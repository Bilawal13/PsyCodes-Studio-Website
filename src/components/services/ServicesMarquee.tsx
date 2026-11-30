import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Clapperboard,
  Globe,
  Bot,
  Smartphone,
  Gamepad2,
} from 'lucide-react';

/** Crisp monochrome WordPress emblem SVG */
const WordPressIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.5 10c0-1.22.26-2.38.72-3.43l3.96 10.85A8.497 8.497 0 0 1 3.5 12zm8.5 8.5c-.84 0-1.65-.12-2.42-.35l2.57-7.47 2.63 7.21c.02.04.04.08.06.12-.89.31-1.84.49-2.84.49zm1.17-12.48c.52-.03.98-.08.98-.08.46-.05.41-.73-.05-.7 0 0-1.39.11-2.29.11-.84 0-2.26-.11-2.26-.11-.46-.03-.52.68-.05.7 0 0 .44.05.9.08l1.34 3.67-1.88 5.64-3.13-9.31c.52-.03.98-.08.98-.08.46-.05.41-.73-.05-.7 0 0-1.39.11-2.29.11-.16 0-.35 0-.55-.01A8.485 8.485 0 0 1 12 3.5c2.22 0 4.24.85 5.76 2.24-.04 0-.07-.01-.11-.01-.84 0-1.44.73-1.44 1.52 0 .71.41 1.31.84 2.02.33.57.71 1.31.71 2.37 0 .73-.28 1.59-.65 2.78l-.86 2.87-3.08-9.27zm3.43 11.44 2.6-7.52c.49-1.22.65-2.19.65-3.06 0-.31-.02-.6-.06-.87A8.458 8.458 0 0 1 20.5 12c0 3.31-1.9 6.18-4.67 7.57l.77-.11z" />
  </svg>
);

/** Crisp monochrome Shopify bag emblem SVG */
const ShopifyIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.9 6.15c-.03-.2-.2-.32-.38-.33-.18-.01-3.65-.06-3.65-.06s-2.42-2.36-2.69-2.62c-.27-.27-.79-.19-.99-.13-.03.01-.45.14-1.15.36-.69-1.98-1.9-3.8-4.04-3.8-.06 0-.12 0-.18.01C5.21-.09 4.53-.19 4 .03c-1.78.73-2.55 3.17-2.85 4.8-.93.29-1.59.49-1.66.52-.51.16-.53.18-.6.66C-.17 6.46-1.5 16.72-1.5 16.72L13.1 19.5l7.9-1.71s-2.07-11.44-2.1-11.64zM10.1 4.18c-.56.17-1.19.37-1.83.57.35-1.36 1.02-2.71 2.13-3.22.34.72.52 1.66.52 2.41-.27.08-.54.16-.82.24zm-2.99.93c-1.24.38-2.6.81-3.93 1.22.38-1.45 1.15-2.89 2.38-3.44.78.37 1.32 1.29 1.55 2.22zm2.28 5.27c-.56-.3-1.26-.46-1.94-.46-1.56 0-2.66.92-2.66 2.26 0 1.34.88 1.98 1.88 2.44.84.38 1.16.65 1.16 1.13 0 .56-.49.94-1.28.94-.89 0-1.69-.38-2.18-.72l-.44 1.34c.54.37 1.48.72 2.52.72 1.84 0 3.07-.94 3.07-2.42 0-1.21-.72-1.88-1.87-2.4-.77-.35-1.14-.6-1.14-1.08 0-.42.36-.82 1.09-.82.65 0 1.22.22 1.55.41l.24-1.34z" transform="translate(2.5 2.2) scale(0.88)" />
  </svg>
);

interface MarqueeServiceItem {
  label: string;
  icon: React.ReactNode;
  hoverColor: string;
  glowShadow: string;
}

const MARQUEE_SERVICES: MarqueeServiceItem[] = [
  {
    label: 'WordPress',
    icon: <WordPressIcon className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-sky-300',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(56,189,248,0.55)]',
  },
  {
    label: 'Shopify',
    icon: <ShopifyIcon className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-emerald-300',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(52,211,153,0.55)]',
  },
  {
    label: 'AI Product Ads',
    icon: <Sparkles className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-cyan-300',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(34,211,238,0.6)]',
  },
  {
    label: 'AI Content Videos',
    icon: <Clapperboard className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-fuchsia-300',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(232,121,249,0.55)]',
  },
  {
    label: 'Custom Website',
    icon: <Globe className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-indigo-300',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(129,140,248,0.55)]',
  },
  {
    label: 'AI Automation',
    icon: <Bot className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-[#D2FF3A]',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(210,255,58,0.55)]',
  },
  {
    label: 'Apps',
    icon: <Smartphone className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-sky-300',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(56,189,248,0.55)]',
  },
  {
    label: 'Games',
    icon: <Gamepad2 className="w-6 h-6 sm:w-7 sm:h-7" />,
    hoverColor: 'group-hover/item:text-purple-300',
    glowShadow: 'group-hover/item:drop-shadow-[0_0_16px_rgba(192,132,252,0.6)]',
  },
];

/**
 * ServicesMarquee - Spline.design-inspired infinite horizontal monochrome showcase strip.
 * Features deep feathered edge fades, silky continuous glide, pause-on-hover,
 * and glowing icon + typography micro-interactions for each service offering.
 */
export const ServicesMarquee: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      aria-label="Additional Capabilities & Services"
      className="relative z-10 w-full py-14 sm:py-20 bg-[#05070b]/90 border-y border-white/[0.06] overflow-hidden select-none group"
    >
      {/* Subtle Ambient Center Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-28 rounded-full bg-cyan-500/[0.06] blur-[80px]"
      />

      {/* Feathered Edge Mask Container (matches Spline's soft left/right fade-into-black) */}
      <div className="relative w-full max-w-[1440px] mx-auto overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_86%,transparent_100%)]">
        <div
          className="flex w-max animate-marquee will-change-transform"
          style={{ animationDuration: '34s' }}
        >
          {/* Track A */}
          <div className="flex items-center gap-12 sm:gap-16 lg:gap-20 shrink-0 pr-12 sm:pr-16 lg:pr-20">
            {MARQUEE_SERVICES.map((item, idx) => (
              <Link
                key={`a-${idx}`}
                to={`/contact?subject=${encodeURIComponent(item.label)}`}
                state={{ subject: item.label }}
                className="group/item inline-flex items-center gap-3 sm:gap-3.5 text-white/45 hover:text-white transition-all duration-300 hover:scale-[1.06] shrink-0 py-2"
              >
                <span
                  className={`transition-all duration-300 ${item.hoverColor} ${item.glowShadow}`}
                >
                  {item.icon}
                </span>
                <span className="font-display font-semibold text-lg sm:text-xl md:text-2xl tracking-tight whitespace-nowrap transition-colors duration-300">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Track B (Exact Duplicate for seamless infinite loop) */}
          <div
            aria-hidden="true"
            className="flex items-center gap-12 sm:gap-16 lg:gap-20 shrink-0 pr-12 sm:pr-16 lg:pr-20"
          >
            {MARQUEE_SERVICES.map((item, idx) => (
              <Link
                key={`b-${idx}`}
                to={`/contact?subject=${encodeURIComponent(item.label)}`}
                state={{ subject: item.label }}
                tabIndex={-1}
                className="group/item inline-flex items-center gap-3 sm:gap-3.5 text-white/45 hover:text-white transition-all duration-300 hover:scale-[1.06] shrink-0 py-2"
              >
                <span
                  className={`transition-all duration-300 ${item.hoverColor} ${item.glowShadow}`}
                >
                  {item.icon}
                </span>
                <span className="font-display font-semibold text-lg sm:text-xl md:text-2xl tracking-tight whitespace-nowrap transition-colors duration-300">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ServicesMarquee;
