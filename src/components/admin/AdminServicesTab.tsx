import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2, Eye, EyeOff, Pencil, X } from 'lucide-react';
import { Service } from '../../types';
import { SERVICE_PILLARS } from '../../data/servicesData';

const CANONICAL_PILLAR_SLUGS = new Set(SERVICE_PILLARS.map((p) => p.id));

const serviceFormSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters.').max(140),
  slug: z
    .string()
    .trim()
    .min(2, 'Slug is required.')
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens.'),
  discipline_tag: z.string().trim().min(2).max(60),
  badge: z.string().trim().min(2).max(60),
  category: z.enum(['engineering', 'ai', 'mobile', 'game', 'design', 'video']),
  description: z.string().trim().min(5, 'Description must be at least 5 characters.').max(2000),
  tech_stack_csv: z.string().trim().max(500).optional().default(''),
  deliverables_csv: z.string().trim().max(500).optional().default(''),
  display_order: z.coerce.number().int().min(0).max(9999),
  published: z.boolean(),
});

type ServiceFormValues = z.infer<typeof serviceFormSchema>;

export interface ServiceMutationPayload {
  title: string;
  slug: string;
  discipline_tag: string;
  badge: string;
  category: Service['category'];
  description: string;
  icon: string;
  tech_stack: string[];
  deliverables: string[];
  display_order: number;
  published: boolean;
}

export interface AdminServicesTabProps {
  services: Service[];
  isSaving?: boolean;
  onCreateService: (payload: ServiceMutationPayload, onDone?: () => void) => void;
  onUpdateService: (id: string, payload: Partial<ServiceMutationPayload>, onDone?: () => void) => void;
  onTogglePublish: (service: Service) => void;
  onDeleteService: (id: string, title: string) => void;
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const AdminServicesTab: React.FC<AdminServicesTabProps> = ({
  services,
  isSaving = false,
  onCreateService,
  onUpdateService,
  onTogglePublish,
  onDeleteService,
}) => {
  const [modalMode, setModalMode] = useState<'closed' | 'create' | 'edit'>('closed');
  const [editingService, setEditingService] = useState<Service | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      title: '',
      slug: '',
      discipline_tag: 'ENGINEERING',
      badge: 'STUDIO SERVICE',
      category: 'engineering',
      description: '',
      tech_stack_csv: 'TypeScript, React, Supabase',
      deliverables_csv: 'Production Source Code, Deployment Setup',
      display_order: services.length + 1,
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
    setEditingService(null);
    reset({
      title: '',
      slug: '',
      discipline_tag: 'ENGINEERING',
      badge: 'STUDIO SERVICE',
      category: 'engineering',
      description: '',
      tech_stack_csv: 'TypeScript, React, Supabase',
      deliverables_csv: 'Production Source Code, Deployment Setup',
      display_order: services.length + 1,
      published: true,
    });
    setModalMode('create');
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    reset({
      title: service.title,
      slug: service.slug,
      discipline_tag: service.discipline_tag || 'ENGINEERING',
      badge: service.badge || 'STUDIO SERVICE',
      category: service.category || 'engineering',
      description: service.description || '',
      tech_stack_csv: (service.tech_stack || []).join(', '),
      deliverables_csv: (service.deliverables || []).join(', '),
      display_order: service.display_order,
      published: service.published,
    });
    setModalMode('edit');
  };

  const onSubmit = (values: ServiceFormValues) => {
    const payload: ServiceMutationPayload = {
      title: values.title,
      slug: values.slug,
      discipline_tag: values.discipline_tag,
      badge: values.badge,
      category: values.category,
      description: values.description,
      icon: editingService?.icon || 'Cpu',
      tech_stack: (values.tech_stack_csv || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: (values.deliverables_csv || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      display_order: values.display_order,
      published: values.published,
    };

    const closeModal = () => {
      setModalMode('closed');
      setEditingService(null);
    };

    if (modalMode === 'edit' && editingService) {
      onUpdateService(editingService.id, payload, closeModal);
    } else {
      onCreateService(payload, closeModal);
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold font-display text-white">
            Service Offerings ({services.length})
          </h2>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Connected to the live /services catalogue: matching pillar slugs (development, ai-automation, content-media, design-branding, devops-cloud) override core pillar metadata & visibility; new slugs appear under Additional Offerings.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="shrink-0 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer hover:shadow-cyan-400/30 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>NEW SERVICE</span>
        </button>
      </div>

      {/* Create / Edit Service Form */}
      {modalMode !== 'closed' && (
        <div className="p-6 rounded-2xl bg-[#101426] border border-cyan-400/35 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-bold text-white">
              {modalMode === 'edit' ? `Edit Service — ${editingService?.title}` : 'Create Service Offering'}
            </h3>
            <button
              type="button"
              onClick={() => setModalMode('closed')}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close service form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-mono text-slate-400 mb-1">Service Title *</label>
              <input
                type="text"
                {...register('title')}
                placeholder="e.g. Custom AI Copilots"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.title && <p className="text-red-400 mt-1 font-mono">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Slug *</label>
              <input
                type="text"
                {...register('slug')}
                placeholder="custom-ai-copilots"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white font-mono focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.slug && <p className="text-red-400 mt-1 font-mono">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Discipline Tag *</label>
              <input
                type="text"
                {...register('discipline_tag')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Category *</label>
              <select
                {...register('category')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              >
                <option value="engineering">Engineering</option>
                <option value="ai">AI & Automation</option>
                <option value="mobile">Mobile</option>
                <option value="game">Game Development</option>
                <option value="design">Design & Branding</option>
                <option value="video">Content & Media</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block font-mono text-slate-400 mb-1">Description *</label>
              <textarea
                rows={3}
                {...register('description')}
                placeholder="Clear description of this service and client outcome"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none resize-none"
              />
              {errors.description && (
                <p className="text-red-400 mt-1 font-mono">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Tech Stack (comma-separated)</label>
              <input
                type="text"
                {...register('tech_stack_csv')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Deliverables (comma-separated)</label>
              <input
                type="text"
                {...register('deliverables_csv')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Badge</label>
              <input
                type="text"
                {...register('badge')}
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
              <label className="inline-flex items-center gap-2 font-mono text-slate-300 cursor-pointer">
                <input type="checkbox" {...register('published')} />
                <span>Published on Public Services Page</span>
              </label>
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
                  {isSaving ? 'Saving...' : modalMode === 'edit' ? 'Update Service' : 'Save Service'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {services.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container/50 border border-border-glass text-center text-xs font-mono text-slate-400">
          No database service records yet. The 5 default studio pillars remain active; add records here to customize pillars or publish additional offerings.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {services.map((s) => {
            const isCoreOverride = CANONICAL_PILLAR_SLUGS.has(s.slug);
            return (
              <div
                key={s.id}
                className="p-6 rounded-2xl bg-surface-container/70 border border-border-glass flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-white">{s.title}</span>
                    <span className="text-xs font-mono text-cyan-400">/{s.slug}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        isCoreOverride
                          ? 'bg-violet-500/15 text-violet-300 border-violet-400/30'
                          : 'bg-cyan-500/10 text-cyan-300 border-cyan-400/25'
                      }`}
                    >
                      {isCoreOverride ? 'CORE PILLAR OVERRIDE' : 'LIVE OFFERING'}
                    </span>
                    {!s.published && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-mono border border-amber-500/20">
                        HIDDEN
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-text-muted block mt-0.5">
                    Order #{s.display_order} · {s.discipline_tag} — {s.description}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(s)}
                    className="p-2 rounded-lg bg-surface-deep text-slate-300 hover:text-[#00DDEB] border border-border-glass cursor-pointer transition-colors"
                    title="Edit service"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onTogglePublish(s)}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                      s.published
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                        : 'bg-surface-deep text-text-muted hover:text-white border-border-glass'
                    }`}
                    title={s.published ? 'Hide from public Services page' : 'Publish to Services page'}
                  >
                    {s.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteService(s.id, s.title)}
                    className="p-2 rounded-lg bg-surface-deep text-red-400 hover:bg-red-500/20 border border-border-glass cursor-pointer transition-colors"
                    title="Delete service"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
