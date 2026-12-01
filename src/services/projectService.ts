import { supabase, isSupabaseConfigured, isDemoModeEnabled } from '../lib/supabase/client';
import type { Database } from '../lib/supabase/types';
import { PROJECTS } from '../data/mockData';
import { Project, ProjectCategory, ProjectStatus } from '../types';

type ProjectRow = Database['public']['Tables']['projects']['Row'];
type ProjectInsert = Database['public']['Tables']['projects']['Insert'];
type ProjectUpdate = Database['public']['Tables']['projects']['Update'];

function mapRowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    short_description: row.short_description ?? row.description ?? '',
    description: row.description ?? row.short_description ?? '',
    category: row.category as ProjectCategory,
    category_label: row.category_label ?? 'Digital Product',
    cover_image: row.cover_image ?? '/assets/banner/psycodes_banner_dark.png',
    logo: row.logo ?? undefined,
    screenshots: row.screenshots ?? [],
    technologies: row.technologies ?? [],
    features: row.features ?? [],
    project_url: row.project_url ?? undefined,
    play_store_url: row.play_store_url ?? undefined,
    github_url: row.github_url ?? undefined,
    status: row.status as ProjectStatus,
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    display_order: row.display_order ?? 0,
    engineering_challenge: row.engineering_challenge ?? undefined,
    core_architecture: row.core_architecture ?? undefined,
    runtime_target: row.runtime_target ?? undefined,
    state_paradigm: row.state_paradigm ?? undefined,
    storage_engine: row.storage_engine ?? undefined,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export const projectService = {
  /** Public query: returns only published projects ordered by display_order */
  async getPublished(): Promise<Project[]> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) {
        return PROJECTS.filter((p) => p.published);
      }
      throw new Error('Portfolio service is currently unavailable.');
    }

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('display_order', { ascending: true });

    if (error) {
      if (isDemoModeEnabled()) {
        return PROJECTS.filter((p) => p.published);
      }
      throw new Error(`Failed to fetch published projects: ${error.message}`);
    }

    return (data ?? []).map(mapRowToProject);
  },

  /** Admin query: returns all projects including drafts (enforced by RLS) */
  async getAll(): Promise<Project[]> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) return PROJECTS;
      throw new Error('Supabase is not configured.');
    }

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      if (isDemoModeEnabled()) return PROJECTS;
      throw new Error(`Failed to fetch projects: ${error.message}`);
    }

    return (data ?? []).map(mapRowToProject);
  },

  async getBySlug(slug: string): Promise<Project | null> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) {
        return PROJECTS.find((p) => p.slug === slug && p.published) || null;
      }
      throw new Error('Portfolio service is currently unavailable.');
    }

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();

    if (error) {
      if (isDemoModeEnabled()) {
        return PROJECTS.find((p) => p.slug === slug && p.published) || null;
      }
      throw new Error(`Failed to fetch project "${slug}": ${error.message}`);
    }

    return data ? mapRowToProject(data) : null;
  },

  async create(project: Omit<ProjectInsert, 'id'>): Promise<Project> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to create projects.');
    }

    const { data, error } = await supabase
      .from('projects')
      .insert(project)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to create project.');
    }

    return mapRowToProject(data);
  },

  async update(id: string, project: ProjectUpdate): Promise<Project> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to update projects.');
    }

    const { data, error } = await supabase
      .from('projects')
      .update(project)
      .eq('id', id)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to update project.');
    }

    return mapRowToProject(data);
  },

  async delete(id: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to delete projects.');
    }

    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      throw new Error(error.message || 'Failed to delete project.');
    }
  },
};

export default projectService;
