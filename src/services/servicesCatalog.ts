import { SERVICE_PILLARS, ServicePillar } from '../data/servicesData';
import { Service } from '../types';

export interface PublicServicesCatalogData {
  /** True when the services table has ever been initialized/managed in Supabase */
  initialized: boolean;
  /** Published services returned from Supabase (unpublished rows are never returned publicly) */
  services: Service[];
}

export interface MergedServicesCatalog {
  pillars: ServicePillar[];
  additionalOfferings: Service[];
  isEmpty: boolean;
  initialized: boolean;
}

const CANONICAL_PILLAR_IDS = new Set(SERVICE_PILLARS.map((p) => p.id));

/**
 * Single authoritative Services catalogue resolver shared by:
 * - HomeServicesSection (Homepage & Services listing)
 * - ServicesPage (Additional Offerings)
 * - ServicePillarPage (/services/:pillarId detail routes)
 *
 * Explicit initialization semantics:
 * - `initialized === false` (fresh, genuinely uninitialized DB): returns the 5 static default pillars.
 * - `initialized === true` (catalogue has been managed in Supabase):
 *     - ONLY published canonical pillars present in `services` are displayed (with DB title/description/order).
 *     - Unpublished canonical pillars are NEVER shown publicly.
 *     - If 0 published pillars exist (`services = []`), `pillars` is `[]` and `isEmpty` is `true`
 *       — static default pillars are NEVER silently restored.
 *     - Published non-canonical rows appear in `additionalOfferings`.
 */
export function mergeServicesCatalog(
  dbServices: Service[] = [],
  options: { initialized?: boolean } = {}
): MergedServicesCatalog {
  const initialized = options.initialized ?? dbServices.length > 0;

  if (!initialized) {
    return {
      pillars: SERVICE_PILLARS,
      additionalOfferings: [],
      isEmpty: false,
      initialized: false,
    };
  }

  const publishedRows = dbServices.filter((s) => s.published !== false);
  const bySlug = new Map<string, Service>();
  for (const svc of publishedRows) {
    bySlug.set(svc.slug, svc);
  }

  const mergedPillars = SERVICE_PILLARS.map((pillar, idx) => {
    const record = bySlug.get(pillar.id);
    if (!record) return null;

    return {
      pillar: {
        ...pillar,
        title: record.title || pillar.title,
        overview: record.description || pillar.overview,
        intro: record.description || pillar.intro,
      },
      order: record.display_order ?? idx + 1,
    };
  })
    .filter((entry): entry is { pillar: ServicePillar; order: number } => entry !== null)
    .sort((a, b) => a.order - b.order)
    .map((entry, idx) => ({
      ...entry.pillar,
      number: String(idx + 1).padStart(2, '0'),
    }));

  const additionalOfferings = publishedRows
    .filter((s) => !CANONICAL_PILLAR_IDS.has(s.slug))
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  return {
    pillars: mergedPillars,
    additionalOfferings,
    isEmpty: mergedPillars.length === 0 && additionalOfferings.length === 0,
    initialized: true,
  };
}

/**
 * Resolves a single canonical service pillar detail record + visible switcher/related pillars
 * using the exact same initialized/published rules as the Homepage and Services listing.
 */
export function resolveServicePillar(
  pillarId: string | undefined,
  dbServices: Service[] = [],
  options: { initialized?: boolean } = {}
): {
  pillar: ServicePillar | null;
  allPillars: ServicePillar[];
  relatedPillars: ServicePillar[];
  additionalOfferings: Service[];
  initialized: boolean;
} {
  const { pillars, additionalOfferings, initialized } = mergeServicesCatalog(dbServices, options);
  const pillar = pillarId ? pillars.find((p) => p.id === pillarId) || null : null;
  const relatedPillars = pillar ? pillars.filter((p) => p.id !== pillar.id) : pillars;
  return { pillar, allPillars: pillars, relatedPillars, additionalOfferings, initialized };
}
