import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inquiryService } from '../services/inquiryService';
import type { InquiryStatus } from '../lib/supabase/types';
import { Inquiry } from '../types';

export const useInquiries = (enabled = true) => {
  return useQuery({
    queryKey: ['inquiries'],
    queryFn: () => inquiryService.getAll(),
    enabled,
  });
};

export const useInquiryMutations = () => {
  const queryClient = useQueryClient();

  const submitMutation = useMutation({
    mutationFn: (
      inquiry: Omit<Inquiry, 'id' | 'receipt_uid' | 'created_at' | 'updated_at' | 'status'>
    ) => inquiryService.submit(inquiry),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['inquiries'] }),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: InquiryStatus }) =>
      inquiryService.updateStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['inquiries'] }),
  });

  return { submitMutation, updateStatusMutation };
};
