import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import {
  Play,
  ArrowRight,
  ArrowDown,
  Search,
  X,
  Gamepad2,
  Clock,
  Sparkles,
  Monitor,
} from 'lucide-react';
import { gameService } from '../../services/gameService';
import {
  ArcadeCategoryId,
  ArcadeGameView,
  normalizeArcadeGame,
  getAvailableArcadeCategories,
  getRecentlyPlayedSlugs,
} from '../../data/arcadeData';
import { ScrollReveal } from '../../components/common/ScrollReveal';

const HERO_PHRASES = [
  { text: 'PLAY.', accent: 'from-white via-white to-white/75' },
  { text: 'EXPLORE.', accent: 'from-white via-white to-white/75' },
  { text: 'REPEAT.', accent: 'from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA]' },
];

/**
 * Section A — Arcade Hero
 * Expressive gaming atmosphere while maintaining exact Services/LAB typography and animation conventions.
 */
const ArcadeHero: React.FC<{
  featuredPlayableSlug?: string;
  onExplore: () => void;
}> = ({ featuredPlayableSlug, onExplore }) => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.72], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.72], ['0px', '-44px']);

  const btnX = useMotionValue(-120);
  const btnY = useMotionValue(-120);
  const btnGlow = useMotionTemplate`radial-gradient(120px circle at ${btnX}px ${btnY}px, rgba(0, 221, 235, 0.32), transparent 70%)`;

  const handleBtnMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    btnX.set(e.clientX - rect.left);
    btnY.set(e.clientY - rect.top);
  };

  const handleBtnLeave = () => {
    btnX.set(-120);
    btnY.set(-120);
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle Arcade Grid & Atmospheric Blue/Violet Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 62% at 50% 50%, black 20%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 72% 62% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.45, 0.7, 0.45] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] sm:w-[820px] h-[360px] sm:h-[460px] rounded-full bg-gradient-to-tr from-[#4263EB]/24 via-[#7957D5]/22 to-[#00DDEB]/16 blur-[140px]"
      />

      {/* Centered Hero Copy & CTAs */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: heroOpacity, scale: heroScale, y: heroY }
        }
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center"
      >
        <motion.span
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 12, filter: 'blur(6px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-slate-400 mb-6"
        >
          PSYCODES ARCADE
        </motion.span>

        <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-0.035em] leading-[1.04] mb-6 sm:mb-8">
          {HERO_PHRASES.map((phrase, idx) => (
            <motion.span
              key={phrase.text}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 26, filter: 'blur(12px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.8,
                delay: 0.08 + idx * 0.13,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`block sm:inline-block sm:mr-[0.22em] last:mr-0 bg-gradient-to-b ${phrase.accent} bg-clip-text text-transparent pb-1`}
            >
              {phrase.text}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 18, filter: 'blur(8px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl text-slate-400 font-sans font-normal leading-relaxed max-w-2xl mb-10 sm:mb-12"
        >
          Step into the Arcade. Discover new worlds, challenge yourself and play something worth coming back for—right inside your browser.
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 16, scale: 0.97 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          {featuredPlayableSlug && (
            <Link
              to={`/arcade/${featuredPlayableSlug}`}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-display font-bold text-sm sm:text-base tracking-tight shadow-[0_0_32px_rgba(0,221,235,0.34)] hover:shadow-[0_0_46px_rgba(0,221,235,0.5)] transition-all duration-300 group"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Now</span>
            </Link>
          )}

          <button
            type="button"
            onClick={onExplore}
            onMouseMove={handleBtnMove}
            onMouseLeave={handleBtnLeave}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/[0.07] hover:bg-white/[0.11] border border-white/15 hover:border-[#00DDEB]/50 backdrop-blur-xl text-white font-display font-medium text-sm sm:text-base tracking-tight shadow-[0_0_35px_rgba(0,221,235,0.12),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: btnGlow }}
            />
            <span className="relative z-10">Explore Games</span>
            <span className="relative z-10 w-6 h-6 rounded-full bg-white/10 group-hover:bg-[#00DDEB]/20 flex items-center justify-center transition-colors">
              <ArrowDown className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-y-0.5 transition-transform duration-300" />
            </span>
          </button>
        </motion.div>
      </motion.div>

    </section>
  );
};

export const ArcadePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ArcadeCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const {
    data: rawGames = [],
    isLoading: isLoadingGames,
    isError: isGamesError,
    error: gamesError,
  } = useQuery({
    queryKey: ['arcade-games'],
    queryFn: () => gameService.getPublished(),
  });

  const games: ArcadeGameView[] = useMemo(
    () =>
      rawGames
        .filter((g) => g.published !== false)
        .map(normalizeArcadeGame),
    [rawGames]
  );

  // Load recently played slugs from localStorage
  useEffect(() => {
    setRecentSlugs(getRecentlyPlayedSlugs());
  }, []);

  const recentlyPlayedGames = useMemo(
    () =>
      recentSlugs
        .map((slug) => games.find((g) => g.slug === slug))
        .filter((g): g is ArcadeGameView => Boolean(g)),
    [recentSlugs, games]
  );

  // Featured game: prefer featured + playable, else first featured
  const featuredGame = useMemo(
    () =>
      games.find((g) => g.featured && g.playable) ||
      games.find((g) => g.featured) ||
      games[0] ||
      null,
    [games]
  );

  const availableCategories = useMemo(
    () => getAvailableArcadeCategories(games),
    [games]
  );

  // Filtered + searched games
  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return games.filter((game) => {
      const matchesCat =
        activeCategory === 'all' ||
        game.arcadeCategories.includes(activeCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        game.title.toLowerCase().includes(q) ||
        game.primaryCategoryName.toLowerCase().includes(q) ||
        game.category_label.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q) ||
        game.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [games, activeCategory, searchQuery]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative flex flex-col w-full min-h-screen bg-[#080C18] text-white overflow-x-clip selection:bg-[#00DDEB]/25 selection:text-[#00DDEB]">
      {/* SECTION A — ARCADE HERO */}
      <ArcadeHero
        featuredPlayableSlug={
          featuredGame?.playable ? featuredGame.slug : undefined
        }
        onExplore={() => scrollToSection('featured-game')}
      />

      {/* SECTION D (CONTEXTUAL) — RECENTLY PLAYED (Only shown when history exists) */}
      {recentlyPlayedGames.length > 0 && (
        <section className="relative z-10 py-10 border-t border-white/[0.07] bg-[#101426]/40">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <ScrollReveal yOffset={14}>
              <div className="flex items-center gap-2.5 mb-5">
                <Clock className="w-4 h-4 text-[#00DDEB]" />
                <h2 className="font-display text-lg font-bold text-white tracking-tight">
                  Recently Played
                </h2>
              </div>

              <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
                {recentlyPlayedGames.map((game) => (
                  <Link
                    key={game.id}
                    to={`/arcade/${game.slug}`}
                    className="group shrink-0 flex items-center gap-3.5 p-2.5 pr-5 rounded-2xl bg-[#101426] border border-white/10 hover:border-[#00DDEB]/45 transition-all duration-200"
                  >
                    <img
                      src={game.thumbnail}
                      alt={game.title}
                      loading="lazy"
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="block font-display text-sm font-semibold text-white group-hover:text-[#00DDEB] transition-colors">
                        {game.title}
                      </span>
                      <span className="block font-mono text-[10px] text-slate-400">
                        {game.playable ? 'Jump back in' : game.status_label}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* SECTION B — FEATURED GAME SPOTLIGHT */}
      {featuredGame && (
        <section
          id="featured-game"
          className="relative z-10 scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.07]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400 block mb-2">
                    Featured Game
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                    Spotlight Cabinet
                  </h2>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {featuredGame.primaryCategoryName} · {featuredGame.status_label}
                </span>
              </div>

              <div className="group relative rounded-[28px] bg-gradient-to-br from-[#101426] via-[#131432] to-[#080C18] border border-white/10 hover:border-[#00DDEB]/45 overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] transition-all duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Cinematic Artwork Preview */}
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[440px] bg-[#080C18] overflow-hidden">
                    <img
                      src={featuredGame.cover_image}
                      alt={featuredGame.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/90 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#131432]/75 pointer-events-none" />

                    {/* Status & Featured Badges */}
                    <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
                      {featuredGame.playable && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00DDEB] text-[#080C18] text-[11px] font-mono font-bold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#080C18]" />
                          Playable Now
                        </span>
                      )}
                      {featuredGame.isNew && (
                        <span className="px-3 py-1 rounded-full bg-[#7957D5]/85 backdrop-blur-md text-white text-[11px] font-mono font-semibold uppercase tracking-wider">
                          New
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Narrative & Play CTA */}
                  <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                    <div className="space-y-5">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#00DDEB]">
                        {featuredGame.category_label}
                      </span>

                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.1]">
                        {featuredGame.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {featuredGame.description}
                      </p>

                      {/* Supported Devices */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <Monitor className="w-4 h-4 text-slate-500 mr-1" />
                        {featuredGame.supportedDevices.map((dev) => (
                          <span
                            key={dev}
                            className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-slate-300"
                          >
                            {dev}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/arcade/${featuredGame.slug}`}
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-display font-bold text-sm tracking-tight shadow-[0_0_28px_rgba(0,221,235,0.3)] transition-all group/play"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>
                          {featuredGame.playable ? 'Play Now' : 'View Game'}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* SECTION C — GAME DISCOVERY (Search + Categories + Curated Library) */}
      <section
        id="library"
        className="relative z-10 scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400 block mb-2">
                  Game Discovery
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                  Browse the Arcade
                </h2>
              </div>

              {/* Live Search Input */}
              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search games, tags, genres..."
                  aria-label="Search games"
                  className="w-full rounded-full bg-[#101426] border border-white/10 focus:border-[#00DDEB]/60 focus:outline-none pl-11 pr-10 py-3 text-sm text-white placeholder:text-slate-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills (Horizontally scrollable on mobile) */}
            <div
              role="tablist"
              aria-label="Filter games by category"
              className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 sm:mb-12 border-b border-white/[0.08] no-scrollbar"
            >
              {availableCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                const count =
                  cat.id === 'all'
                    ? games.length
                    : games.filter((g) => g.arcadeCategories.includes(cat.id))
                        .length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-mono transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#00DDEB] text-[#080C18] font-bold shadow-[0_0_20px_rgba(0,221,235,0.28)]'
                        : 'bg-[#101426]/80 border border-white/10 text-slate-400 hover:text-white hover:border-white/25'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] ${
                        isActive ? 'text-[#080C18]/75' : 'text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Game Library Cards */}
          {isLoadingGames ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8">
              {[0, 1].map((s) => (
                <div
                  key={s}
                  className={`${s === 0 ? 'lg:col-span-7' : 'lg:col-span-5'} rounded-[24px] bg-[#101426]/70 border border-white/[0.08] p-8 animate-pulse h-80`}
                />
              ))}
            </div>
          ) : isGamesError ? (
            <div className="rounded-[24px] bg-[#101426]/70 border border-red-500/30 p-10 text-center max-w-2xl mx-auto">
              <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-2">
                Arcade Temporarily Unavailable
              </p>
              <p className="text-sm text-slate-300">
                {gamesError instanceof Error
                  ? gamesError.message
                  : 'Unable to load arcade titles right now.'}
              </p>
            </div>
          ) : (
          <AnimatePresence mode="popLayout">
            {filteredGames.length > 0 ? (
              <motion.div
                layout={!shouldReduceMotion}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8"
              >
                {filteredGames.map((game, idx) => {
                  const colSpan =
                    filteredGames.length === 1
                      ? 'lg:col-span-12'
                      : idx % 2 === 0
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5';

                  return (
                    <motion.article
                      key={game.id}
                      layout={!shouldReduceMotion}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 24 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.97 }
                      }
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`${colSpan} group flex flex-col`}
                    >
                      <Link
                        to={`/arcade/${game.slug}`}
                        className="flex flex-col h-full rounded-[24px] bg-[#101426]/75 border border-white/[0.08] hover:border-[#00DDEB]/45 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)]"
                      >
                        {/* Thumbnail with Play Hover Overlay */}
                        <div className="relative aspect-[16/10] w-full bg-[#080C18] overflow-hidden">
                          <img
                            src={game.cover_image}
                            alt={game.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#101426] via-[#101426]/20 to-transparent pointer-events-none" />

                          {/* Top Badges */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                            <span className="px-3 py-1 rounded-full bg-[#080C18]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-200">
                              {game.primaryCategoryName}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold ${
                                game.playable
                                  ? 'bg-[#00DDEB] text-[#080C18]'
                                  : 'bg-[#080C18]/80 backdrop-blur-md border border-white/10 text-slate-300'
                              }`}
                            >
                              {game.status_label}
                            </span>
                          </div>

                          {/* Center Animated Play Indicator on Hover */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#080C18]/35 backdrop-blur-[2px]">
                            <div className="w-14 h-14 rounded-full bg-[#00DDEB] text-[#080C18] flex items-center justify-center shadow-[0_0_30px_rgba(0,221,235,0.5)] transform scale-90 group-hover:scale-100 transition-transform duration-300">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </div>
                          </div>
                        </div>

                        {/* Card Details */}
                        <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-5">
                          <div className="space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                              <Gamepad2 className="w-3.5 h-3.5 text-[#7957D5]" />
                              <span>{game.category_label}</span>
                            </div>

                            <h3 className="font-display text-2xl font-bold text-white tracking-tight group-hover:text-[#00DDEB] transition-colors">
                              {game.title}
                            </h3>

                            <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
                              {game.description}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-300 group-hover:text-white transition-colors">
                              {game.playable ? 'Play in Browser' : 'View Game Details'}
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#00DDEB] group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              /* Polished Search/Filter Empty State */
              <motion.div
                key="empty-games"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-[24px] bg-[#101426]/65 border border-dashed border-white/15 p-12 sm:p-16 text-center max-w-xl mx-auto"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center mx-auto mb-5 text-[#00DDEB]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  No matching games found
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  Try adjusting your search keywords or reset the category filter to browse all available Arcade titles.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#00DDEB] text-[#080C18] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          )}
        </div>
      </section>

      {/* SECTION G — CLOSING CTA */}
      <section className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8 pt-8 pb-28 sm:pb-32">
        <ScrollReveal>
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#101426] via-[#151236] to-[#080C18] border border-[#7957D5]/35 p-8 sm:p-14 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_24px_70px_rgba(0,0,0,0.8)] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#7957D5]/18 blur-[100px]"
            />

            <div className="relative z-10 flex flex-col gap-3 max-w-2xl text-center md:text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                Got a game in mind?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Have an idea for a game or want to build something of your own? Let&apos;s make it happen.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-[0_0_28px_rgba(0,221,235,0.28)] group"
              >
                <span>Build With Us</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/services/development"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white/[0.04] border border-white/15 text-white font-mono text-xs uppercase tracking-wider font-medium hover:border-[#00DDEB]/50 hover:bg-white/[0.08] transition-all"
              >
                Game Development
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default ArcadePage;
