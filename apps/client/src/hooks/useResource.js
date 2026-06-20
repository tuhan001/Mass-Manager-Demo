import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api, getApiError } from '../lib/api.js';

export function useResource(resource, params = {}, fallback = []) {
  return useQuery({
    queryKey: [resource, params],
    queryFn: async () => {
      const response = await api.get(`/${resource}`, { params });
      return response.data;
    },
    select: (payload) => payload?.data || [],
    placeholderData: fallback
  });
}

export function useCreateResource(resource) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const response = await api.post(`/${resource}`, payload);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [resource] });
      toast.success('Saved successfully');
    },
    onError: (error) => toast.error(getApiError(error, 'Unable to save'))
  });
}
