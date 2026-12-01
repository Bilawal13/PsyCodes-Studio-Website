import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, ExternalLink, Trash2, Eye, EyeOff, Pencil, X } from 'lucide-react';
import { Game, GameStatus } from '../../types';

const gameFormSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters.').max(140),
  slug: z
    .string()
    .trim()
    .min(2, 'Slug is required.')
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens.'),
  description: z.string().trim().min(5, 'Description must be at least 5 characters.').max(4000),
  category: z.string().trim().min(2).max(60),
  category_label: z.string().trim().min(2).max(100),
  status: z.enum(['available', 'in_development', 'coming_soon']),
  game_url: z.string().trim().max(500).optional().default(''),
  instructions: z.string().trim().max(2000).optional().default(''),
  thumbnail: z.string().trim().min(1, 'Thumbnail path or URL is required.').max(500),
  cover_image: z.string().trim().min(1, 'Cover image path or URL is required.').max(500),
  engine_spec: z.string().trim().max(120).optional().default('Unity 6 / WebGL'),
  runtime_target: z.string().trim().max(120).optional().default('Browser / WebGL'),
  estimated_release: z.string().trim().max(80).optional().default(''),
  display_order: z.coerce.number().int().min(0).max(9999),
  featured: z.boolean(),
  published: z.boolean(),
});

type GameFormValues = z.infer<typeof gameFormSchema>;

const STATUS_LABELS: Record<GameStatus, string> = {
  available: 'Playable Now',
  in_development: 'In Development',
  coming_soon: 'Coming Soon',
};

export interface GameMutationPayload {
  title: string;
  slug: string;
  description: string;
  category: string;
  category_label: string;
  status: GameStatus;
  status_label: string;
  game_url: string | null;
  instructions: string | null;
  thumbnail: string;
  cover_image: string;
  engine_spec: string | null;
  runtime_target: string | null;
  estimated_release: string | null;
  display_order: number;
  featured: boolean;
  published: boolean;
}

export interface AdminGamesTabProps {
  games: Game[];
  isSaving?: boolean;
  onCreateGame: (payload: GameMutationPayload, onDone?: () => void) => void;
  onUpdateGame: (id: string, payload: Partial<GameMutationPayload>, onDone?: () => void) => void;
  onTogglePublish: (game: Game) => void;
  onDeleteGame: (id: string, title: string) => void;
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const AdminGamesTab: React.FC<AdminGamesTabProps> = ({
  games,
  isSaving = false,
  onCreateGame,
  onUpdateGame,
  onTogglePublish,
  onDeleteGame,
}) => {
  const [modalMode, setModalMode] = useState<'closed' | 'create' | 'edit'>('closed');
  const [editingGame, setEditingGame] = useState<Game | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<GameFormValues>({
    resolver: zodResolver(gameFormSchema),
    defaultValues: {
      title: '',
      slug: '',
      description: '',
      category: 'arcade',
      category_label: 'Arcade Prototype',
      status: 'in_development',
      game_url: '',
      instructions: '',
      thumbnail: '/assets/banner/psycodes_banner_dark.png',
      cover_image: '/assets/banner/psycodes_banner_dark.png',
      engine_spec: 'Unity 6 / WebGL',
      runtime_target: 'Browser / WebGL',
      estimated_release: '',
      display_order: games.length + 1,
      featured: false,
      published: true,
    },
  });

  const watchedTitle = watch('title');
  const watchedStatus = watch('status');

  useEffect(() => {
    if (modalMode === 'create' && watchedTitle) {
      setValue('slug', slugify(watchedTitle), { shouldValidate: false });
    }
  }, [modalMode, watchedTitle, setValue]);

  const openCreateModal = () => {
    setEditingGame(null);
    reset({
      title: '',
      slug: '',
      description: '',
      category: 'arcade',
      category_label: 'Arcade Prototype',
      status: 'in_development',
      game_url: '',
      instructions: '',
      thumbnail: '/assets/banner/psycodes_banner_dark.png',
      cover_image: '/assets/banner/psycodes_banner_dark.png',
      engine_spec: 'Unity 6 / WebGL',
      runtime_target: 'Browser / WebGL',
      estimated_release: '',
      display_order: games.length + 1,
      featured: false,
      published: true,
    });
    setModalMode('create');
  };

  const openEditModal = (game: Game) => {
    setEditingGame(game);
    reset({
      title: game.title,
      slug: game.slug,
      description: game.description,
      category: game.category || 'arcade',
      category_label: game.category_label || 'Arcade Prototype',
      status: game.status,
      game_url: game.game_url || '',
      instructions: game.instructions || '',
      thumbnail: game.thumbnail,
      cover_image: game.cover_image,
      engine_spec: game.engine_spec || '',
      runtime_target: game.runtime_target || '',
      estimated_release: game.estimated_release || '',
      display_order: game.display_order,
      featured: game.featured,
      published: game.published,
    });
    setModalMode('edit');
  };

  const onSubmit = (values: GameFormValues) => {
    const payload: GameMutationPayload = {
      title: values.title,
      slug: values.slug,
      description: values.description,
      category: values.category,
      category_label: values.category_label,
      status: values.status,
      status_label: STATUS_LABELS[values.status],
      game_url: values.game_url?.trim() || null,
      instructions: values.instructions?.trim() || null,
      thumbnail: values.thumbnail,
      cover_image: values.cover_image,
      engine_spec: values.engine_spec?.trim() || null,
      runtime_target: values.runtime_target?.trim() || null,
      estimated_release: values.estimated_release?.trim() || null,
      display_order: values.display_order,
      featured: values.featured,
      published: values.published,
    };

    const closeModal = () => {
      setModalMode('closed');
      setEditingGame(null);
    };

    if (modalMode === 'edit' && editingGame) {
      onUpdateGame(editingGame.id, payload, closeModal);
    } else {
      onCreateGame(payload, closeModal);
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-display text-white">
          Arcade Cabinets ({games.length})
        </h2>
        <button
          type="button"
          onClick={openCreateModal}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer hover:shadow-cyan-400/30 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>NEW CABINET</span>
        </button>
      </div>

      {/* Create / Edit Game Form */}
      {modalMode !== 'closed' && (
        <div className="p-6 rounded-2xl bg-[#101426] border border-cyan-400/35 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-bold text-white">
              {modalMode === 'edit' ? `Edit Arcade Game — ${editingGame?.title}` : 'Create Arcade Game'}
            </h3>
            <button
              type="button"
              onClick={() => setModalMode('closed')}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close game form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-mono text-slate-400 mb-1">Game Title *</label>
              <input
                type="text"
                {...register('title')}
                placeholder="e.g. Psycho Runner"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.title && <p className="text-red-400 mt-1 font-mono">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">URL Slug *</label>
              <input
                type="text"
                {...register('slug')}
                placeholder="psycho-runner"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white font-mono focus:border-[#00DDEB] focus:outline-none"
              />
              {errors.slug && <p className="text-red-400 mt-1 font-mono">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Release Status *</label>
              <select
                {...register('status')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              >
                <option value="available">Playable Now (Available)</option>
                <option value="in_development">In Development (shows in Lab Experiments)</option>
                <option value="coming_soon">Coming Soon</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Category Label *</label>
              <input
                type="text"
                {...register('category_label')}
                placeholder="e.g. Arcade Action"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-mono text-slate-400 mb-1">Description *</label>
              <textarea
                rows={3}
                {...register('description')}
                placeholder="Describe gameplay, mechanics, and visual theme"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none resize-none"
              />
              {errors.description && (
                <p className="text-red-400 mt-1 font-mono">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">
                Playable Embed URL {watchedStatus === 'available' ? '(Recommended)' : '(Optional)'}
              </label>
              <input
                type="text"
                {...register('game_url')}
                placeholder="/games/my-game/index.html or https://..."
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Engine Spec</label>
              <input
                type="text"
                {...register('engine_spec')}
                placeholder="Unity 6 / WebGL"
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Thumbnail Path / URL *</label>
              <input
                type="text"
                {...register('thumbnail')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Cover Image Path / URL *</label>
              <input
                type="text"
                {...register('cover_image')}
                className="w-full px-3 py-2 rounded-lg bg-[#080C18] border border-white/10 text-white focus:border-[#00DDEB] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-slate-400 mb-1">Controls / Instructions</label>
              <input
                type="text"
                {...register('instructions')}
                placeholder="WASD to move, Space to jump"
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
                  <span>Featured in Arcade</span>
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
                  {isSaving ? 'Saving...' : modalMode === 'edit' ? 'Update Cabinet' : 'Save Cabinet'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {games.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container/50 border border-border-glass text-center text-xs font-mono text-slate-400">
          No arcade games in Supabase yet. Click &ldquo;NEW CABINET&rdquo; to add one.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {games.map((g) => (
            <div
              key={g.id}
              className="p-6 rounded-2xl bg-surface-container/70 border border-border-glass flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-white">{g.title}</span>
                  <span className="text-xs font-mono text-cyan-400">/arcade/{g.slug}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                      g.status === 'available'
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                        : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                    }`}
                  >
                    {g.status_label}
                  </span>
                  {!g.published && (
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-mono border border-amber-500/20">
                      DRAFT
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-text-muted block mt-0.5">
                  Order #{g.display_order} · {g.category_label} · {g.engine_spec || 'Unity 6'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(g)}
                  className="p-2 rounded-lg bg-surface-deep text-slate-300 hover:text-[#00DDEB] border border-border-glass cursor-pointer transition-colors"
                  title="Edit cabinet"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onTogglePublish(g)}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    g.published
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                      : 'bg-surface-deep text-text-muted hover:text-white border-border-glass'
                  }`}
                  title={g.published ? 'Unpublish cabinet' : 'Publish cabinet'}
                >
                  {g.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <a
                  href={`/arcade/${g.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-surface-deep text-text-muted hover:text-white border border-border-glass transition-colors"
                  title="Launch cabinet"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onDeleteGame(g.id, g.title)}
                  className="p-2 rounded-lg bg-surface-deep text-red-400 hover:bg-red-500/20 border border-border-glass cursor-pointer transition-colors"
                  title="Delete cabinet"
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
