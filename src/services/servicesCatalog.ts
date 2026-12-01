import { SERVICE_PILLARS, ServicePillar } from '../data/servicesData';
import { Service } from '../types';

export interface MergedServicesCatalog {
  pillars: ServicePillar[];
  additionalOfferings: Service[];
  isEmpty: boolean;
}

const CANONICAL_PILLAR_IDS = new Set(SERVICE_PILLARS.map((p) => p.id));

/**
 * Single authoritative Services catalogue resolver shared by:
 * - HomeServicesSection (Homepage & Services listing)
 * - ServicesPage (Additional Offerings)
 * - ServicePillarPage (/services/:pillarId detail routes)
 *
 * Rules:
 * 1. If `dbServices` is empty (fresh DB before any services records are seeded),
 *    the 5 canonical `SERVICE_PILLARS` are returned with their bespoke visuals.
 * 2. If `dbServices` contains records matching canonical pillar slugs:
 *    - Published matching rows override `title`, `overview`/`intro`, and `display_order`.
 *    - Any canonical pillar marked `published === false` is excluded from public routes.
 *    - If ALL canonical pillars are unpublished (`published === false`), `pillars` is `[]`
 *      and `isEmpty` is `true` — static pillars are NEVER silently restored.
 * 3. Any published DB rows whose slug is not one of the 5 canonical pillars are
 *    returned as `additionalOfferings` ordered by `display_order`.
 */
export function mergeServicesCatalog(
  dbServices: Service[] = []
): MergedServicesCatalog {
  if (!dbServices || dbServices.length === 0) {
    return {
      pillars: SERVICE_PILLARS,
      additionalOfferings: [],
      isEmpty: false,
    };
  }

  const bySlug = new Map<string, Service>();
  for (const svc of dbServices) {
    bySlug.set(svc.slug, svc);
  }

  const hasAnyCanonicalRecord = dbServices.some((s) => CANONICAL_PILLAR_IDS.has(s.slug));
  const hasExplicitPublishedCanonical = dbServices.some(
    (s) => CANONICAL_PILLAR_IDS.has(s.slug) && s.published !== false
  );
  const hasExplicitHiddenCanonical = dbServices.some(
    (s) => CANONICAL_PILLAR_IDS.has(s.slug) && s.published === false
  );

  const mergedPillars = SERVICE_PILLARS.map((pillar, idx) => {
    const override = bySlug.get(pillar.id);

    if (override) {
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
    }

    // If canonical pillars are actively managed in Supabase and RLS filtered out an unpublished
    // canonical pillar (so only a subset of published canonical rows was returned), hide missing ones
    // when at least one published canonical row exists and no explicit hidden rows are present.
    const visible =
      !hasAnyCanonicalRecord || (hasExplicitHiddenCanonical && !hasExplicitPublishedCanonical)
        ? !hasExplicitHiddenCanonical
        : false;

    return {
      pillar,
      order: idx + 1,
      visible,
    };
  })
    .filter((entry) => entry.visible)
    .sort((a, b) => a.order - b.order)
    .map((entry, idx) => ({
      ...entry.pillar,
      number: String(idx + 1).padStart(2, '0'),
    }));

  const additionalOfferings = dbServices
    .filter((s) => s.published !== false && !CANONICAL_PILLAR_IDS.has(s.slug))
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  return {
    pillars: mergedPillars,
    additionalOfferings,
    isEmpty: mergedPillars.length === 0 && additionalOfferings.length === 0,
  };
}

/**
 * Resolves a single canonical service pillar detail record + related visible pillars
 * using the exact same merged catalogue rules as the Homepage and Services listing.
 */
export function resolveServicePillar(
  pillarId: string | undefined,
  dbServices: Service[] = []
): {
  pillar: ServicePillar | null;
  allPillars: ServicePillar[];
  relatedPillars: ServicePillar[];
  additionalOfferings: Service[];
} {
  const { pillars, additionalOfferings } = mergeServicesCatalog(dbServices);
  const pillar = pillarId ? pillars.find((p) => p.id === pillarId) || null : null;
  const relatedPillars = pillar ? pillars.filter((p) => p.id !== pillar.id) : pillars;
  return { pillar, allPillars: pillars, relatedPillars, additionalOfferings };
}
