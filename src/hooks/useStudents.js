import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as adminApi from '../api/adminApi';

export function useStudents(params = {}) {
  return useQuery({
    queryKey: ['students', params],
    queryFn: () => adminApi.getStudents(params),
  });
}

export function useBulkUploadStudents() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminApi.bulkUploadStudents,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['students'] }),
  });
}
