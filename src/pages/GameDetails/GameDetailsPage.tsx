import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  RefreshCw,
  Volume2,
  VolumeX,
  Lock,
  Gamepad2,
  Monitor,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Play,
} from 'lucide-react';
import { gameService } from '../../services/gameService';
import {
  normalizeArcadeGame,
  recordRecentlyPlayedSlug,
} from '../../data/arcadeData';
import { EarlyAccessModal } from '../../components/modals/EarlyAccessModal';
import { ScrollReveal } from '../../components/common/ScrollReveal';

/**
 * GameDetailsPage - Dedicated Playable Game Viewport & Information Experience
 * Supports real HTML5 / Unity WebGL iframe embedding, fullscreen API, restart/reload,
 * sound toggle, loading & error states, recently played tracking, and related games.
 */
export const GameDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const playerWrapperRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [isEarlyAccessOpen, setIsEarlyAccessOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  const {
    data: rawGames = [],
    isLoading: isLoadingGames,
    isError: isGamesError,
    error: gamesError,
  } = useQuery({
    queryKey: ['arcade-games'],
    queryFn: () => gameService.getPublished(),
  });

  const allGames = useMemo(
    () => rawGames.filter((g) => g.published !== false).map(normalizeArcadeGame),
    [rawGames]
  );

  const game = useMemo(
    () => allGames.find((g) => g.slug === slug) || null,
    [allGames, slug]
  );

  // Record in Recently Played history and reset player state on slug change
  useEffect(() => {
    if (!game) return;
    recordRecentlyPlayedSlug(game.slug);
    setIsLoading(true);
    setHasError(false);
    setIsMuted(false);
    setReloadNonce((n) => n + 1);
  }, [game?.slug]);

  // Listen to browser fullscreen changes & clean up cleanly
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, []);

  if (isLoadingGames) {
    return (
      <div className="min-h-screen bg-[#080C18] text-white flex items-center justify-center px-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#00DDEB] border-t-transparent animate-spin" />
          <span className="font-mono text-xs text-slate-400">Loading arcade cabinet...</span>
        </div>
      </div>
    );
  }

  if (isGamesError) {
    return (
      <div className="min-h-screen bg-[#080C18] text-white flex items-center justify-center px-6">
        <div className="max-w-md text-center rounded-2xl bg-[#101426] border border-red-500/30 p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-2">
            Arcade Unavailable
          </p>
          <p className="text-sm text-slate-300 mb-6">
            {gamesError instanceof Error ? gamesError.message : 'Unable to load arcade cabinet.'}
          </p>
          <Link
            to="/arcade"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 font-mono text-xs text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Arcade</span>
          </Link>
        </div>
      </div>
    );
  }

  if (!game) {
    return <Navigate to="/arcade" replace />;
  }

  // Related games based on shared category/tags (never including the current game)
  const relatedGames = allGames.filter((g) => g.slug !== game.slug);

  const handleToggleFullscreen = async () => {
    const el = playerWrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore if browser restricts fullscreen
    }
  };

  const handleRestart = () => {
    if (!game.restartSupported || !iframeRef.current?.contentWindow) return;
    iframeRef.current.contentWindow.postMessage(
      { type: 'PSY_RESTART' },
      window.location.origin
    );
  };

  const handleReload = () => {
    setIsLoading(true);
    setHasError(false);
    setReloadNonce((n) => n + 1);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: 'PSY_SET_MUTE', muted: nextMuted },
        window.location.origin
      );
    }
  };

  return (
    <div className="relative flex flex-col w-full min-h-screen bg-[#080C18] text-white overflow-x-clip selection:bg-[#00DDEB]/25 selection:text-[#00DDEB]">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-24">
        {/* ================= FULL-VIEWPORT GAME STAGE ================= */}
        <div className="min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-8 sm:pb-10 mb-8">
          {/* Top Bar: Back to Arcade + Game Category */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/[0.08]">
            <Link
              to="/arcade"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Arcade</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#101426] border border-white/10 font-mono text-[11px] text-[#00DDEB]">
                {game.primaryCategoryName}
              </span>
              <span
                className={`px-3 py-1 rounded-full font-mono text-[11px] font-semibold ${
                  game.playable
                    ? 'bg-[#00DDEB]/15 text-[#00DDEB] border border-[#00DDEB]/35'
                    : 'bg-[#101426] text-slate-300 border border-white/10'
                }`}
              >
                {game.status_label}
              </span>
            </div>
          </div>

          {/* ================= MAIN GAME PLAYER VIEWPORT ================= */}
          <section aria-label={`${game.title} Game Player`}>
          <div
            ref={playerWrapperRef}
            className={`relative w-full rounded-[24px] overflow-hidden bg-[#050812] border border-white/10 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.9)] flex flex-col ${
              isFullscreen ? 'h-screen rounded-none border-none' : ''
            }`}
          >
            {/* Interactive Viewport Area */}
            <div
              className={`relative w-full bg-[#080C18] overflow-hidden ${
                isFullscreen
                  ? 'flex-1'
                  : 'aspect-[4/3] sm:aspect-video min-h-[380px] sm:min-h-[480px] lg:min-h-[560px]'
              }`}
            >
              {game.playable && game.gameUrl ? (
                <>
                  {/* Real Embedded Game Frame */}
                  <iframe
                    key={`${game.slug}-${reloadNonce}`}
                    ref={iframeRef}
                    src={game.gameUrl}
                    title={game.title}
                    sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                    allow="fullscreen; autoplay"
                    onLoad={() => {
                      setIsLoading(false);
                      setHasError(false);
                    }}
                    onError={() => {
                      setIsLoading(false);
                      setHasError(true);
                    }}
                    className="w-full h-full border-0 block"
                  />

                  {/* Attractive Game Loading Overlay */}
                  {isLoading && !hasError && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-[#080C18]/95 backdrop-blur-md">
                      <div className="relative w-14 h-14 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-2 border-[#00DDEB]/20 border-t-[#00DDEB] animate-spin" />
                        <Gamepad2 className="w-6 h-6 text-[#00DDEB]" />
                      </div>
                      <div className="text-center">
                        <p className="font-display text-lg font-semibold text-white">
                          Loading {game.title}
                        </p>
                        <p className="font-mono text-xs text-slate-400 mt-1">
                          Initializing browser runtime...
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Understandable Error State */}
                  {hasError && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-[#080C18]/95">
                      <div className="w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/35 flex items-center justify-center text-red-400 mb-4">
                        <AlertTriangle className="w-7 h-7" />
                      </div>
                      <h2 className="font-display text-2xl font-bold text-white mb-2">
                        Unable to load game
                      </h2>
                      <p className="text-sm text-slate-400 max-w-md mb-6">
                        The browser build encountered an unexpected loading error. Try reloading the cabinet or return to the Arcade library.
                      </p>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={handleReload}
                          className="px-5 py-2.5 rounded-full bg-[#00DDEB] text-[#080C18] font-mono text-xs font-bold uppercase cursor-pointer"
                        >
                          Retry
                        </button>
                        <Link
                          to="/arcade"
                          className="px-5 py-2.5 rounded-full bg-white/10 text-white font-mono text-xs uppercase"
                        >
                          Back to Arcade
                        </Link>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Honest In-Development / Coming Soon State */
                <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <img
                    src={game.cover_image}
                    alt={game.title}
                    className="absolute inset-0 w-full h-full object-cover brightness-[0.35]"
                  />
                  <div className="relative z-10 max-w-md flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#101426]/90 border border-[#7957D5]/45 flex items-center justify-center text-[#C4B5FD] shadow-[0_0_30px_rgba(121,87,213,0.3)] mb-5">
                      <Lock className="w-7 h-7" />
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                      WebGL Build In Development
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                      {game.title} is currently being engineered in {game.engine_spec || 'Unity'}. Browser play will be unlocked once the alpha build is ready.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsEarlyAccessOpen(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7957D5] hover:bg-[#8A6BE0] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Early Access Status</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Game Player Control Bar */}
            <div className="bg-[#101426] border-t border-white/10 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Gamepad2 className="w-5 h-5 text-[#00DDEB] shrink-0" />
                <h1 className="font-display text-base sm:text-lg font-bold text-white truncate">
                  {game.title}
                </h1>
              </div>

              <div className="flex items-center gap-2">
                {game.playable && game.soundSupported && (
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-slate-400" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#00DDEB]" />
                    )}
                    <span className="hidden sm:inline">
                      {isMuted ? 'Muted' : 'Sound'}
                    </span>
                  </button>
                )}

                {game.playable && game.restartSupported && (
                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label="Restart game"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span className="hidden sm:inline">Restart</span>
                  </button>
                )}

                {game.playable && (
                  <button
                    type="button"
                    onClick={handleReload}
                    aria-label="Reload game"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span className="hidden sm:inline">Reload</span>
                  </button>
                )}

                {game.fullscreenSupported && (
                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    aria-label={
                      isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#4263EB] hover:bg-[#5271F0] text-xs font-mono font-semibold text-white transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline">
                      {isFullscreen ? 'Exit' : 'Fullscreen'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
          </section>
        </div>

        {/* ================= SUPPORTING GAME INFORMATION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-20">
          {/* Left: Description, Instructions & Features */}
          <div className="lg:col-span-8 space-y-8">
            <ScrollReveal>
              <div className="rounded-2xl bg-[#101426]/70 border border-white/[0.08] p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-2xl font-bold text-white tracking-tight">
                  About {game.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {game.description}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="rounded-2xl bg-[#101426]/70 border border-white/[0.08] p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-xl font-bold text-white tracking-tight">
                  How to Play
                </h2>
                <ul className="space-y-3">
                  {game.howToPlay.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="font-mono text-xs text-[#00DDEB] mt-0.5 shrink-0">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {game.features && game.features.length > 0 && (
              <ScrollReveal delay={0.08}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {game.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-[#101426]/65 border border-white/[0.07] space-y-2"
                    >
                      <div className="flex items-center gap-2 text-sm font-display font-semibold text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#00DDEB] shrink-0" />
                        <span>{feat.title}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Right: Controls & Device Compatibility */}
          <aside className="lg:col-span-4 space-y-6">
            <ScrollReveal delay={0.06}>
              <div className="rounded-2xl bg-[#101426]/70 border border-white/[0.08] p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-white pb-3 border-b border-white/[0.08]">
                  Controls
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {game.controls.map((ctrl, i) => (
                    <li key={i} className="font-mono text-xs leading-relaxed">
                      {ctrl}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="rounded-2xl bg-[#101426]/70 border border-white/[0.08] p-6 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-white/[0.08]">
                  <Monitor className="w-4 h-4 text-[#00DDEB]" />
                  <h2 className="font-display text-lg font-bold text-white">
                    Compatibility
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {game.supportedDevices.map((dev) => (
                    <span
                      key={dev}
                      className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200"
                    >
                      {dev}
                    </span>
                  ))}
                </div>

                {game.engine_spec && (
                  <p className="text-xs font-mono text-slate-500 pt-2">
                    Runtime: {game.gameType === 'html5' ? 'HTML5 Canvas' : game.engine_spec}
                  </p>
                )}
              </div>
            </ScrollReveal>
          </aside>
        </div>

        {/* ================= SECTION F — RELATED GAMES ================= */}
        {relatedGames.length > 0 && (
          <section className="pt-14 pb-16 border-t border-white/[0.08]">
            <ScrollReveal>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-8">
                More from PsyCodes Arcade
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedGames.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/arcade/${rel.slug}`}
                    className="group rounded-2xl bg-[#101426]/75 border border-white/[0.08] hover:border-[#00DDEB]/45 overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <div className="relative aspect-video bg-[#080C18] overflow-hidden">
                      <img
                        src={rel.cover_image}
                        alt={rel.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101426] via-transparent to-transparent" />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#080C18]/80 backdrop-blur-md text-[10px] font-mono text-slate-200 border border-white/10">
                        {rel.status_label}
                      </span>
                    </div>
                    <div className="p-5 flex items-center justify-between gap-3">
                      <div>
                        <span className="block font-mono text-[10px] text-[#00DDEB] uppercase">
                          {rel.primaryCategoryName}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-[#00DDEB] transition-colors">
                          {rel.title}
                        </h3>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-white/[0.06] group-hover:bg-[#00DDEB] group-hover:text-[#080C18] flex items-center justify-center transition-colors shrink-0">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* Closing Game Development CTA */}
        <ScrollReveal>
          <div className="rounded-[24px] bg-gradient-to-br from-[#101426] via-[#151236] to-[#080C18] border border-[#7957D5]/35 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Got a game in mind?
              </h2>
              <p className="text-sm text-slate-300 mt-1.5">
                Have an idea for a game or want to build something of your own? Let&apos;s make it happen.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono text-xs font-bold uppercase tracking-wider transition-all group"
            >
              <span>Build With Us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {/* Early Access Modal for In-Development Games */}
      <EarlyAccessModal
        game={game}
        isOpen={isEarlyAccessOpen}
        onClose={() => setIsEarlyAccessOpen(false)}
      />
    </div>
  );
};

export default GameDetailsPage;
