import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, ExternalLink, Trash2, Eye, EyeOff, Star, Pencil, X } from 'lucide-react';
import { Project, ProjectCategory, ProjectStatus } from '../../types';

const projectFormSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters.').max(140),
  slug: z
    .string()
    .trim()
    .min(2, 'Slug is required.')
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens.'),
  short_description: z.string().trim().min(5, 'Short summary must be at least 5 characters.').max(300),
  description: z.string().trim().min(5, 'Description must be at least 5 characters.').max(5000),
  category: z.enum(['web', 'mobile', 'saas', 'ai', 'games', 'creative']),
  status: z.enum([
    'In Production',
    'Live System',
    'Active Beta',
    'Alpha Ready',
    'Production Ready',
    'Prototyping',
  ]),
  cover_image: z.string().trim().min(1, 'Cover image path or URL is required.').max(500),
  project_url: z.string().trim().max(500).optional().default(''),
  github_url: z.string().trim().max(500).optional().default(''),
  technologies_csv: z.string().trim().max(500).optional().default(''),
  display_order: z.coerce.number().int().min(0).max(9999),
  featured: z.boolean(),
  published: z.boolean(),
});

type ProjectFormValues = z.infer<typeof projectFormSchema>;

export interface ProjectMutationPayload {
  title: string;
  slug: string;
  short_description: string;
  description: string;
  category: ProjectCategory;
  category_label: string;
  cover_image: string;
  project_url: string | null;
  github_url: string | null;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  display_order: number;
}

export interface AdminProjectsTabProps {
  projects: Project[];
  isSaving?: boolean;
  onCreateProject: (payload: ProjectMutationPayload, onDone?: () => void) => void;
  onUpdateProject: (id: string, payload: Partial<ProjectMutationPayload>, onDone?: () => void) => void;
  onTogglePublish?: (project: Project) => void;
  onToggleFeatured?: (project: Project) => void;
  onDeleteProject: (id: string, title: string) => void;
}

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web & SaaS',
  mobile: 'Mobile Apps',
  saas: 'SaaS Platforms',
  ai: 'AI & Automation',
  games: 'Games & Interactive',
  creative: 'Creative Tech',
};

const PROJECT_STATUSES: ProjectStatus[] = [
  'In Production',
  'Live System',
  'Active Beta',
  'Alpha Ready',
  'Production Ready',
  'Prototyping',
];

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const AdminProjectsTab: React.FC<AdminProjectsTabProps> = ({
  projects,
  isSaving = false,
  onCreateProject,
  onUpdateProject,
  onTogglePublish,
  onToggleFeatured,
  onDeleteProject,
}) => {
  const [modalMode, setModalMode] = useState<'closed' | 'create' | 'edit'>('closed');
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: '',
      slug: '',
      short_description: '',
      description: '',
      category: 'web',
      status: 'In Production',
      cover_image: '/assets/banner/psycodes_banner_dark.png',
      project_url: '',
      github_url: '',
      technologies_csv: 'TypeScript, React, Supabase',
      display_order: projects.length + 1,
      featured: false,
      published: true,
    },
  });

  const watchedTitle = watch('title');

  useEffect(() => {
    if (modalMode === 'create' && watchedTitle) {
      setValue('slug', slugify(watchedTitle), { shouldValidate: false });
    }
  }, [modalMode, watchedTitle, setValue]);

  const openCreateModal = () => {
    setEditingProject(null);
    reset({
      title: '',
      slug: '',
      short_description: '',
      description: '',
      category: 'web',
      status: 'In Production',
      cover_image: '/assets/banner/psycodes_banner_dark.png',
      project_url: '',
      github_url: '',
      technologies_csv: 'TypeScript, React, Supabase',
      display_order: projects.length + 1,
      featured: false,
      published: true,
    });
    setModalMode('create');
  };

  const openEditModal = (project: Project) => {
    setEditingProject(project);
    reset({
      title: project.title,
      slug: project.slug,
      short_description: project.short_description,
      description: project.description,
      category: project.category,
      status: project.status,
      cover_image: project.cover_image,
      project_url: project.project_url || '',
      github_url: project.github_url || '',
      technologies_csv: (project.technologies || []).join(', '),
      display_order: project.display_order,
      featured: project.featured,
      published: project.published,
    });
    setModalMode('edit');
  };

  const onSubmit = (values: ProjectFormValues) => {
    const payload: ProjectMutationPayload = {
      title: values.title,
      slug: values.slug,
      short_description: values.short_description,
      description: values.description,
      category: values.category,
      category_label: CATEGORY_LABELS[values.category],
      cover_image: values.cover_image,
      project_url: values.project_url?.trim() || null,
      github_url: values.github_url?.trim() || null,
      technologies: (values.technologies_csv || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      status: values.status,
      featured: values.featured,
      published: values.published,
      display_order: values.display_order,
    };

    const closeModal = () => {
      setModalMode('closed');
      setEditingProject(null);
    };

    if (modalMode === 'edit' && editingProject) {
      onUpdateProject(editingProject.id, payload, closeModal);
    } else {
      onCreateProject(payload, closeModal);
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-display text-white">
          Studio Projects ({projects.length})
        </h2>
        <button
          type="button"
          onClick={openCreateModal}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer hover:shadow-cyan-400/30 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>NEW PROJECT</span>
        </button>
      </div>

      {/* Create / Edit Project Form */}
      {modalMode !== 'closed' && (
        <div className="p-6 rounded-2xl bg-[#101426] border border-cyan-400/35 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-bold text-white">
              {modalMode === 'edit' ? `Edit Project — ${editingProject?.title}` : 'Create New Project'}
            </h3>
            <button
              type="button"
              onClick={() => setModalMode('closed')}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close project form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-mono text-slate-400 mb-1">Project Title *</label>
              <input
                type="text"
                {...register('title')}
                placeholder="e.g. FitLyfe Mobile Suite"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.title && <p className="text-red-400 mt-1 font-mono">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">URL Slug *</label>
              <input
                type="text"
                {...register('slug')}
                placeholder="fitlyfe-mobile-suite"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white font-mono focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.slug && <p className="text-red-400 mt-1 font-mono">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Category</label>
              <select
                {...register('category')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Status</label>
              <select
                {...register('status')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              >
                {PROJECT_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block font-mono text-slate-400 mb-1">Short Summary *</label>
              <input
                type="text"
                {...register('short_description')}
                placeholder="One-sentence summary of what the project does"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.short_description && (
                <p className="text-red-400 mt-1 font-mono">{errors.short_description.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block font-mono text-slate-400 mb-1">Full Description *</label>
              <textarea
                rows={3}
                {...register('description')}
                placeholder="Detailed project overview"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none resize-none"
              />
              {errors.description && (
                <p className="text-red-400 mt-1 font-mono">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Cover Image Path / URL *</label>
              <input
                type="text"
                {...register('cover_image')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.cover_image && (
                <p className="text-red-400 mt-1 font-mono">{errors.cover_image.message}</p>
              )}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Technologies (comma-separated)</label>
              <input
                type="text"
                {...register('technologies_csv')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Live URL (optional)</label>
              <input
                type="text"
                {...register('project_url')}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Display Order</label>
              <input
                type="number"
                {...register('display_order')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
              <div className="flex items-center gap-5 font-mono text-slate-300">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" {...register('published')} />
                  <span>Published</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" {...register('featured')} />
                  <span>Featured on Homepage</span>
                </label>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalMode('closed')}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-mono uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-[#00DDEB] text-[#080C18] font-mono font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : modalMode === 'edit' ? 'Update Project' : 'Save Project'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {projects.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container/50 border border-border-glass text-center text-xs font-mono text-slate-400">
          No projects in Supabase yet. Click &ldquo;NEW PROJECT&rdquo; to publish your first build.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="p-6 rounded-2xl bg-surface-container/70 border border-border-glass flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-white">{p.title}</span>
                  <span className="text-xs font-mono text-cyan-400">/lab/{p.slug}</span>
                  {p.featured && (
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-mono border border-blue-500/20">
                      FEATURED
                    </span>
                  )}
                  {!p.published && (
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-mono border border-amber-500/20">
                      DRAFT
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-text-muted block mt-0.5">
                  Order #{p.display_order} · {p.category_label} · {p.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(p)}
                  className="p-2 rounded-lg bg-surface-deep text-slate-300 hover:text-[#00DDEB] border border-border-glass cursor-pointer transition-colors"
                  title="Edit project"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                {onToggleFeatured && (
                  <button
                    type="button"
                    onClick={() => onToggleFeatured(p)}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                      p.featured
                        ? 'bg-amber-500/15 text-amber-300 border-amber-400/40'
                        : 'bg-surface-deep text-text-muted hover:text-white border-border-glass'
                    }`}
                    title={p.featured ? 'Unfeature project' : 'Feature project'}
                  >
                    <Star className="w-4 h-4" />
                  </button>
                )}
                {onTogglePublish && (
                  <button
                    type="button"
                    onClick={() => onTogglePublish(p)}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                      p.published
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                        : 'bg-surface-deep text-text-muted hover:text-white border-border-glass'
                    }`}
                    title={p.published ? 'Unpublish (hide from public)' : 'Publish project'}
                  >
                    {p.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                )}
                <a
                  href={`/lab/${p.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-surface-deep text-text-muted hover:text-white border border-border-glass transition-colors"
                  title="View in PsyCodes Lab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onDeleteProject(p.id, p.title)}
                  className="p-2 rounded-lg bg-surface-deep text-red-400 hover:bg-red-500/20 border border-border-glass cursor-pointer transition-colors"
                  title="Delete project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
