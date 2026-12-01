import { SERVICE_PILLARS, ServicePillar } from '../data/servicesData';
import { Service } from '../types';

export interface MergedServicesCatalog {
  pillars: ServicePillar[];
  additionalOfferings: Service[];
}

/**
 * Unifies the canonical 5-pillar design system (`SERVICE_PILLARS`) with live
 * database-managed records from `public.services`.
 *
 * - If a DB row's `slug` matches a canonical pillar `id`, it overrides `title`,
 *   `overview`/`intro`, `display_order`, and `published` visibility.
 * - Any other published DB rows are returned as `additionalOfferings` so admin
 *   changes immediately appear on `/services`.
 */
export function mergeServicesCatalog(
  dbServices: Service[] = []
): MergedServicesCatalog {
  if (!dbServices || dbServices.length === 0) {
    return {
      pillars: SERVICE_PILLARS,
      additionalOfferings: [],
    };
  }

  const bySlug = new Map<string, Service>();
  for (const svc of dbServices) {
    bySlug.set(svc.slug, svc);
  }

  const pillarIds = new Set(SERVICE_PILLARS.map((p) => p.id));

  const mergedPillars = SERVICE_PILLARS.map((pillar, idx) => {
    const override = bySlug.get(pillar.id);
    if (!override) {
      return { pillar, order: idx + 1, visible: true };
    }
    return {
      pillar: {
        ...pillar,
        title: override.title || pillar.title,
        overview: override.description || pillar.overview,
        intro: override.description || pillar.intro,
      },
      order: override.display_order ?? idx + 1,
      visible: override.published !== false,
    };
  })
    .filter((entry) => entry.visible)
    .sort((a, b) => a.order - b.order)
    .map((entry, idx) => ({
      ...entry.pillar,
      number: String(idx + 1).padStart(2, '0'),
    }));

  const additionalOfferings = dbServices
    .filter((s) => s.published !== false && !pillarIds.has(s.slug))
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  return {
    pillars: mergedPillars.length > 0 ? mergedPillars : SERVICE_PILLARS,
    additionalOfferings,
  };
}
