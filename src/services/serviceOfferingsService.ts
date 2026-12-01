import { supabase, isSupabaseConfigured, isDemoModeEnabled } from '../lib/supabase/client';
import type { Database } from '../lib/supabase/types';
import { SERVICES } from '../data/mockData';
import { Service } from '../types';
import type { PublicServicesCatalogData } from './servicesCatalog';

type ServiceRow = Database['public']['Tables']['services']['Row'];
type ServiceInsert = Database['public']['Tables']['services']['Insert'];
type ServiceUpdate = Database['public']['Tables']['services']['Update'];

function mapRowToService(row: ServiceRow): Service {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    discipline_tag: row.discipline_tag ?? 'ENGINEERING',
    badge: row.badge ?? 'STUDIO SERVICE',
    category: row.category as Service['category'],
    description: row.description ?? '',
    icon: row.icon ?? 'Cpu',
    tech_stack: row.tech_stack ?? [],
    deliverables: row.deliverables ?? [],
    features: Array.isArray(row.features) ? (row.features as Service['features']) : undefined,
    case_anchor:
      row.case_anchor && typeof row.case_anchor === 'object' && !Array.isArray(row.case_anchor)
        ? (row.case_anchor as Service['case_anchor'])
        : undefined,
    reliability_metric:
      row.reliability_metric &&
      typeof row.reliability_metric === 'object' &&
      !Array.isArray(row.reliability_metric)
        ? (row.reliability_metric as Service['reliability_metric'])
        : undefined,
    display_order: row.display_order,
    published: row.published,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export const serviceOfferingsService = {
  /**
   * Single-trip public catalogue query via `get_public_services_catalog` RPC.
   * Reliably distinguishes an uninitialized DB (`initialized: false`) from an
   * initialized DB with 0 published services (`initialized: true, services: []`).
   */
  async getPublicCatalog(): Promise<PublicServicesCatalogData> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) {
        return {
          initialized: false,
          services: SERVICES.filter((s) => s.published),
        };
      }
      throw new Error('Services catalogue is currently unavailable.');
    }

    const { data, error } = await supabase.rpc('get_public_services_catalog');

    if (error) {
      if (isDemoModeEnabled()) {
        return {
          initialized: false,
          services: SERVICES.filter((s) => s.published),
        };
      }
      throw new Error(`Failed to fetch services catalogue: ${error.message}`);
    }

    const row = Array.isArray(data) ? data[0] : data;
    const initialized = Boolean(row?.initialized);
    const rawList = Array.isArray(row?.services) ? (row.services as unknown as ServiceRow[]) : [];

    return {
      initialized,
      services: rawList.map(mapRowToService),
    };
  },

  /** Public query: returns published services only */
  async getPublished(): Promise<Service[]> {
    const catalog = await this.getPublicCatalog();
    return catalog.services;
  },

  async getAll(): Promise<Service[]> {
    if (!isSupabaseConfigured()) {
      if (isDemoModeEnabled()) return SERVICES;
      throw new Error('Supabase is not configured.');
    }

    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      if (isDemoModeEnabled()) return SERVICES;
      throw new Error(`Failed to fetch services: ${error.message}`);
    }

    return (data ?? []).map(mapRowToService);
  },

  async create(service: Omit<ServiceInsert, 'id'>): Promise<Service> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to create services.');
    }

    const { data, error } = await supabase
      .from('services')
      .insert(service)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to create service.');
    }

    return mapRowToService(data);
  },

  async update(id: string, service: ServiceUpdate): Promise<Service> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to update services.');
    }

    const { data, error } = await supabase
      .from('services')
      .update(service)
      .eq('id', id)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to update service.');
    }

    return mapRowToService(data);
  },

  async delete(id: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase must be configured to delete services.');
    }

    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) {
      throw new Error(error.message || 'Failed to delete service.');
    }
  },
};

export default serviceOfferingsService;
