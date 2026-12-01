import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { projectService } from '../services/projectService';
import type { Database } from '../lib/supabase/types';

type ProjectInsert = Omit<Database['public']['Tables']['projects']['Insert'], 'id'>;
type ProjectUpdate = Database['public']['Tables']['projects']['Update'];

export const usePublishedProjects = () => {
  return useQuery({
    queryKey: ['projects', 'published'],
    queryFn: () => projectService.getPublished(),
  });
};

export const useProjects = (enabled = true) => {
  return useQuery({
    queryKey: ['projects', 'admin'],
    queryFn: () => projectService.getAll(),
    enabled,
  });
};

export const useProjectBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['project', slug],
    queryFn: () => projectService.getBySlug(slug),
    enabled: Boolean(slug),
  });
};

export const useProjectMutations = () => {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['projects'] });
    queryClient.invalidateQueries({ queryKey: ['lab-projects'] });
  };

  const createMutation = useMutation({
    mutationFn: (project: ProjectInsert) => projectService.create(project),
    onSuccess: invalidate,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProjectUpdate }) =>
      projectService.update(id, data),
    onSuccess: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => projectService.delete(id),
    onSuccess: invalidate,
  });

  return { createMutation, updateMutation, deleteMutation };
};
