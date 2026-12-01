import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { gameService } from '../services/gameService';
import type { Database } from '../lib/supabase/types';

type GameInsert = Omit<Database['public']['Tables']['games']['Insert'], 'id'>;
type GameUpdate = Database['public']['Tables']['games']['Update'];

export const usePublishedGames = () => {
  return useQuery({
    queryKey: ['games', 'published'],
    queryFn: () => gameService.getPublished(),
  });
};

export const useGames = (enabled = true) => {
  return useQuery({
    queryKey: ['games', 'admin'],
    queryFn: () => gameService.getAll(),
    enabled,
  });
};

export const useGameBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['game', slug],
    queryFn: () => gameService.getBySlug(slug),
    enabled: Boolean(slug),
  });
};

export const useGameMutations = () => {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['games'] });
    queryClient.invalidateQueries({ queryKey: ['arcade-games'] });
  };

  const createMutation = useMutation({
    mutationFn: (game: GameInsert) => gameService.create(game),
    onSuccess: invalidate,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: GameUpdate }) =>
      gameService.update(id, data),
    onSuccess: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => gameService.delete(id),
    onSuccess: invalidate,
  });

  return { createMutation, updateMutation, deleteMutation };
};
