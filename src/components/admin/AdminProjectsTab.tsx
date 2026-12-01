import React, { useState } from 'react';
import { Plus, ExternalLink, Trash2, Eye, EyeOff, Star, X } from 'lucide-react';
import { Project, ProjectCategory, ProjectStatus } from '../../types';

export interface AdminProjectsTabProps {
  projects: Project[];
  onCreateProject: (payload: {
    title: string;
    slug: string;
    short_description: string;
    description: string;
    category: ProjectCategory;
    category_label: string;
    cover_image: string;
    technologies: string[];
    status: ProjectStatus;
    featured: boolean;
    published: boolean;
    display_order: number;
  }) => void;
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

/**
 * AdminProjectsTab — Projects registry management with real form validation,
 * publish/featured toggles, and canonical /lab/:slug preview links.
 */
export const AdminProjectsTab: React.FC<AdminProjectsTabProps> = ({
  projects,
  onCreateProject,
  onTogglePublish,
  onToggleFeatured,
  onDeleteProject,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('web');
  const [coverImage, setCoverImage] = useState('/assets/banner/psycodes_banner_dark.png');
  const [techInput, setTechInput] = useState('TypeScript, React, Supabase');
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !shortDesc.trim()) return;
    const slug = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    onCreateProject({
      title: title.trim(),
      slug,
      short_description: shortDesc.trim(),
      description: description.trim() || shortDesc.trim(),
      category,
      category_label: CATEGORY_LABELS[category],
      cover_image: coverImage.trim() || '/assets/banner/psycodes_banner_dark.png',
      technologies: techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      status: 'In Production',
      featured,
      published,
      display_order: projects.length + 1,
    });

    setTitle('');
    setShortDesc('');
    setDescription('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-display text-white">
          Studio Projects ({projects.length})
        </h2>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer hover:shadow-cyan-400/30 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>NEW PROJECT</span>
        </button>
      </div>

      {/* Create Project Modal (replaces browser prompt()) */}
      {showModal && (
        <div className="p-6 rounded-2xl bg-[#101426] border border-cyan-400/35 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-bold text-white">Create New Project</h3>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-mono text-slate-400 mb-1">Project Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. FitLyfe Mobile Suite"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-slate-400 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block font-mono text-slate-400 mb-1">Short Summary *</label>
              <input
                type="text"
                required
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
                placeholder="One-sentence summary of what the project does"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-mono text-slate-400 mb-1">Full Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed project overview"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block font-mono text-slate-400 mb-1">Cover Image Path / URL</label>
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-slate-400 mb-1">Technologies (comma-separated)</label>
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
              <div className="flex items-center gap-5 font-mono text-slate-300">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                  />
                  <span>Published</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                  />
                  <span>Featured on Homepage</span>
                </label>
              </div>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#00DDEB] text-[#080C18] font-mono font-bold uppercase tracking-wider cursor-pointer"
              >
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {projects.map((p) => (
          <div
            key={p.id || p.slug}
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
                {p.category_label} · {p.status}
              </span>
            </div>

            <div className="flex items-center gap-2">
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
    </div>
  );
};
