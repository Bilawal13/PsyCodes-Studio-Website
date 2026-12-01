import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceOfferingsService } from '../services/serviceOfferingsService';
import type { Database } from '../lib/supabase/types';

type ServiceInsert = Omit<Database['public']['Tables']['services']['Insert'], 'id'>;
type ServiceUpdate = Database['public']['Tables']['services']['Update'];

export const usePublishedServices = () => {
  return useQuery({
    queryKey: ['services', 'published-catalog'],
    queryFn: () => serviceOfferingsService.getPublicCatalog(),
  });
};

export const useServices = (enabled = true) => {
  return useQuery({
    queryKey: ['services', 'admin'],
    queryFn: () => serviceOfferingsService.getAll(),
    enabled,
  });
};

export const useServiceMutations = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (service: ServiceInsert) => serviceOfferingsService.create(service),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['services'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: ServiceUpdate }) =>
      serviceOfferingsService.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['services'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => serviceOfferingsService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['services'] }),
  });

  return { createMutation, updateMutation, deleteMutation };
};
