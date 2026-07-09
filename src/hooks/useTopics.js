import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as teacherApi from '../api/teacherApi';

export function useTopics(batchId) {
  return useQuery({
    queryKey: ['topics', batchId],
    queryFn: () => teacherApi.getTopics(batchId),
    enabled: !!batchId,
  });
}

export function useCreateTopic() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ batchId, data }) => teacherApi.createTopic(batchId, data),
    onSuccess: (_, { batchId }) => queryClient.invalidateQueries({ queryKey: ['topics', batchId] }),
  });
}

export function useReorderTopics() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ batchId, orderedIds }) => teacherApi.reorderTopics(batchId, orderedIds),
    onSuccess: (_, { batchId }) => queryClient.invalidateQueries({ queryKey: ['topics', batchId] }),
  });
}
