import { Project, Game } from '../types';

export type LabFilterCategory =
  | 'all'
  | 'development'
  | 'ai-automation'
  | 'games'
  | 'content-media'
  | 'design-branding';

export interface LabFilterOption {
  id: LabFilterCategory;
  label: string;
}

export const LAB_FILTERS: LabFilterOption[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'development', label: 'Development' },
  { id: 'ai-automation', label: 'AI & Automation' },
  { id: 'games', label: 'Games' },
  { id: 'content-media', label: 'Content & Media' },
  { id: 'design-branding', label: 'Design & Branding' },
];

export interface LabProjectView extends Project {
  labCategories: LabFilterCategory[];
  primaryCategoryLabel: string;
  accentHex: string;
}

/**
 * Maps existing Project records from Supabase / mockData into the finalized LAB categories
 * without duplicating or fabricating project entries.
 */
export function normalizeLabProject(project: Project): LabProjectView {
  const categories = new Set<LabFilterCategory>();

  switch (project.category) {
    case 'mobile':
      categories.add('development');
      break;
    case 'web':
      categories.add('development');
      if (project.slug === 'psycodes-digital-engine') {
        categories.add('design-branding');
      }
      break;
    case 'ai':
      categories.add('ai-automation');
      if (project.slug === 'auto-shorts-clipper') {
        categories.add('content-media');
      }
      break;
    case 'games':
      categories.add('games');
      break;
    case 'saas':
      categories.add('development');
      break;
    case 'creative':
      categories.add('design-branding');
      categories.add('content-media');
      break;
    default:
      categories.add('development');
  }

  let primaryCategoryLabel = 'Development';
  let accentHex = '#4263EB';

  if (project.category === 'ai') {
    primaryCategoryLabel = 'AI & Automation';
    accentHex = '#7957D5';
  } else if (project.category === 'games') {
    primaryCategoryLabel = 'Games';
    accentHex = '#EC4899';
  } else if (project.category === 'creative') {
    primaryCategoryLabel = 'Design & Branding';
    accentHex = '#F59E0B';
  } else {
    primaryCategoryLabel = 'Development';
    accentHex = '#4263EB';
  }

  return {
    ...project,
    labCategories: Array.from(categories),
    primaryCategoryLabel,
    accentHex,
  };
}

export interface LabExperimentItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  statusLabel: string;
  typeLabel: string;
  techLine: string;
  href: string;
}

/**
 * Derives experimental / in-development prototypes from real existing GAMES data.
 * Clearly distinguishes prototypes from completed production projects.
 */
export function getLabExperiments(games: Game[]): LabExperimentItem[] {
  return games
    .filter((g) => g.published && g.status === 'in_development')
    .map((g) => ({
      id: g.id,
      slug: g.slug,
      title: g.title,
      subtitle: g.category_label,
      description: g.description,
      statusLabel: g.status_label || 'In Development',
      typeLabel: 'Game Prototype',
      techLine: g.engine_spec || g.runtime_target || 'Unity / WebGL',
      href: `/arcade/${g.slug}`,
    }));
}
