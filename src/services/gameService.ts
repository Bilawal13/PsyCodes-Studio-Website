import { supabase, isSupabaseConfigured, isDemoModeEnabled } from '../lib/supabase/client';
import type { Database } from '../lib/supabase/types';
import { GAMES } from '../data/mockData';
import { Game, GameStatus } from '../types';

type GameRow = Database['public']['Tables']['games']['Row'];
type GameInsert = Database['public']['Tables']['games']['Insert'];
type GameUpdate = Database['public']['Tables']['games']['Update'];

function mapRowToGame(row: GameRow): Game {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description ?? '',
    category: row.category ?? 'arcade',
    category_label: row.category_label ?? 'Arcade Prototype',
    thumbnail: row.thumbnail ?? row.cover_image ?? '/assets/banner/psycodes_banner_dark.png',
    cover_image: row.cover_image ?? row.thumbnail ?? '/assets/banner/psycodes_banner_dark.png',
    game_url: row.game_url ?? undefined,
    instructions: row.instructions ?? undefined,
    status: row.status as GameStatus,
    status_label: row.status_label ?? 'In Development',
    published: Boolean(row.published),
    featured: Boolean(row.featured),
    display_order: row.display_order ?? 0,
    engine_spec: row.engine_spec ?? undefined,
    runtime_target: row.runtime_target ?? undefined,
    controller_support: row.controller_support ?? undefined,
    estimated_release: row.estimated_release ?? undefined,
    tech_details: row.tech_details ?? undefined,
    hud_specs:
      row.hud_specs && typeof row.hud_specs === 'object' && !Array.isArray(row.hud_specs)
        ? (row.hud_specs as Game['hud_specs'])
        : undefined,
    features: Array.isArray(row.game_features)
      ? (row.game_features as Game['features'])
      : undefined,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export const gameService = {
  async getPublished(): Promise<Game[]> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) {
        return GAMES.filter((g) => g.published);
      }
      throw new Error('Arcade catalogue is currently unavailable.');
    }

    const { data, error } = await supabase
      .from('games')
      .select('*')
      .eq('published', true)
      .order('display_order', { ascending: true });

    if (error) {
      if (isDemoModeEnabled()) return GAMES.filter((g) => g.published);
      throw new Error(`Failed to fetch published games: ${error.message}`);
    }

    return (data ?? []).map(mapRowToGame);
  },

  async getAll(): Promise<Game[]> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) return GAMES;
      throw new Error('Supabase is not configured.');
    }

    const { data, error } = await supabase
      .from('games')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      if (isDemoModeEnabled()) return GAMES;
      throw new Error(`Failed to fetch games: ${error.message}`);
    }

    return (data ?? []).map(mapRowToGame);
  },

  async getBySlug(slug: string): Promise<Game | null> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) {
        return GAMES.find((g) => g.slug === slug && g.published) || null;
      }
      throw new Error('Arcade catalogue is currently unavailable.');
    }

    const { data, error } = await supabase
      .from('games')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();

    if (error) {
      if (isDemoModeEnabled()) {
        return GAMES.find((g) => g.slug === slug && g.published) || null;
      }
      throw new Error(`Failed to fetch game "${slug}": ${error.message}`);
    }

    return data ? mapRowToGame(data) : null;
  },

  async create(game: Omit<GameInsert, 'id'>): Promise<Game> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to create games.');
    }

    const { data, error } = await supabase
      .from('games')
      .insert(game)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to create game.');
    }

    return mapRowToGame(data);
  },

  async update(id: string, game: GameUpdate): Promise<Game> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to update games.');
    }

    const { data, error } = await supabase
      .from('games')
      .update(game)
      .eq('id', id)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to update game.');
    }

    return mapRowToGame(data);
  },

  async delete(id: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to delete games.');
    }

    const { error } = await supabase.from('games').delete().eq('id', id);
    if (error) {
      throw new Error(error.message || 'Failed to delete game.');
    }
  },
};

export default gameService;
