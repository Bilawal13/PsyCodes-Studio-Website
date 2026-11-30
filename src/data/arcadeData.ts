import { Game } from '../types';

export type ArcadeCategoryId =
  | 'all'
  | 'action'
  | 'adventure'
  | 'arcade'
  | 'puzzle'
  | 'racing'
  | 'platformer'
  | 'strategy'
  | 'casual'
  | 'multiplayer';

export interface ArcadeCategoryOption {
  id: ArcadeCategoryId;
  label: string;
}

export const ALL_ARCADE_CATEGORIES: ArcadeCategoryOption[] = [
  { id: 'all', label: 'All Games' },
  { id: 'action', label: 'Action' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'puzzle', label: 'Puzzle' },
  { id: 'racing', label: 'Racing' },
  { id: 'platformer', label: 'Platformer' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'casual', label: 'Casual' },
  { id: 'multiplayer', label: 'Multiplayer' },
];

export interface ArcadeGameView extends Game {
  arcadeCategories: ArcadeCategoryId[];
  primaryCategoryName: string;
  tags: string[];
  gameUrl?: string;
  gameType: 'html5' | 'unity-webgl';
  aspectRatio: '16/9' | '4/3';
  playable: boolean;
  isNew: boolean;
  popular: boolean;
  supportedDevices: string[];
  howToPlay: string[];
  controls: string[];
  fullscreenSupported: boolean;
  restartSupported: boolean;
  soundSupported: boolean;
}

/**
 * Local playable build registry keyed by game slug.
 * Adding a new playable HTML5 or Unity WebGL game only requires placing its files
 * under public/games/<slug>/index.html and registering its metadata here.
 */
const PLAYABLE_BUILD_OVERRIDES: Record<
  string,
  Partial<ArcadeGameView>
> = {
  'balloon-popper': {
    playable: true,
    status_label: 'Playable Now',
    gameUrl: '/games/balloon-popper/index.html',
    gameType: 'html5',
    aspectRatio: '16/9',
    isNew: true,
    popular: true,
    arcadeCategories: ['arcade', 'casual'],
    primaryCategoryName: 'Arcade',
    tags: ['reflex', 'arcade', 'casual', 'combo', 'browser', 'html5'],
    supportedDevices: ['Desktop', 'Tablet', 'Mobile Touch'],
    howToPlay: [
      'Click or tap rising pressurized balloons before they float off screen.',
      'Chain consecutive hits to multiply your score up to x12.',
      'Pop glowing cyan bonus balloons for +2 seconds of extra time.',
      'Avoid crimson spiked hazard balloons—they deduct points and reset your combo.',
    ],
    controls: [
      'Mouse Click / Tap — Pop balloons',
      'R Key — Instant round restart',
    ],
    fullscreenSupported: true,
    restartSupported: true,
    soundSupported: true,
  },
  'hot-cocoa-run': {
    playable: false,
    gameType: 'unity-webgl',
    aspectRatio: '16/9',
    isNew: false,
    popular: true,
    arcadeCategories: ['adventure', 'casual'],
    primaryCategoryName: 'Adventure',
    tags: ['cozy', 'adventure', 'unity', '2d', 'physics', 'delivery'],
    supportedDevices: ['Desktop', 'Gamepad'],
    howToPlay: [
      'Navigate sub-zero forest trails as a fox barista delivering hot cocoa.',
      'Keep an eye on your cup temperature gauge during wind gusts.',
      'Stop by glowing campfires to reheat your kettle and unlock trail perks.',
    ],
    controls: [
      'WASD / Arrow Keys — Move across snow trails',
      'Space — Dash over ice slicks',
      'Gamepad — Full Xbox & PlayStation controller support',
    ],
    fullscreenSupported: true,
    restartSupported: false,
    soundSupported: false,
  },
};

/**
 * Normalizes a Game record from Supabase / mockData into a rich ArcadeGameView.
 */
export function normalizeArcadeGame(game: Game): ArcadeGameView {
  const override = PLAYABLE_BUILD_OVERRIDES[game.slug] || {};

  const defaultCategories: ArcadeCategoryId[] =
    game.category === 'arcade'
      ? ['arcade', 'casual']
      : game.category === 'action'
      ? ['action']
      : game.category === 'puzzle'
      ? ['puzzle']
      : ['adventure', 'casual'];

  const resolvedGameUrl = override.gameUrl || game.game_url;
  const playable =
    typeof override.playable === 'boolean'
      ? override.playable
      : Boolean(resolvedGameUrl);

  return {
    ...game,
    arcadeCategories: override.arcadeCategories || defaultCategories,
    primaryCategoryName:
      override.primaryCategoryName ||
      (game.category === 'arcade' ? 'Arcade' : 'Adventure'),
    tags: override.tags || [game.category, 'browser'],
    gameUrl: resolvedGameUrl,
    gameType: override.gameType || 'unity-webgl',
    aspectRatio: override.aspectRatio || '16/9',
    playable,
    status_label: override.status_label || game.status_label,
    isNew: Boolean(override.isNew),
    popular: Boolean(override.popular ?? game.featured),
    supportedDevices: override.supportedDevices || ['Desktop'],
    howToPlay:
      override.howToPlay ||
      (game.instructions ? [game.instructions] : [game.description]),
    controls: override.controls || [game.controller_support || 'Keyboard & Mouse'],
    fullscreenSupported: override.fullscreenSupported ?? true,
    restartSupported: override.restartSupported ?? false,
    soundSupported: override.soundSupported ?? false,
  };
}

/**
 * Returns only categories that actually have matching games (plus 'All Games').
 */
export function getAvailableArcadeCategories(
  games: ArcadeGameView[]
): ArcadeCategoryOption[] {
  return ALL_ARCADE_CATEGORIES.filter((cat) => {
    if (cat.id === 'all') return true;
    return games.some((g) => g.arcadeCategories.includes(cat.id));
  });
}

// ================= RECENTLY PLAYED (LOCAL STORAGE) =================

const RECENTLY_PLAYED_KEY = 'psycodes_arcade_recently_played';
const MAX_RECENT_ITEMS = 6;

export function getRecentlyPlayedSlugs(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENTLY_PLAYED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export function recordRecentlyPlayedSlug(slug: string): void {
  try {
    const current = getRecentlyPlayedSlugs().filter((s) => s !== slug);
    const updated = [slug, ...current].slice(0, MAX_RECENT_ITEMS);
    window.localStorage.setItem(RECENTLY_PLAYED_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}
