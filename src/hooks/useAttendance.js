import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as teacherApi from '../api/teacherApi';

export function useUploadAttendance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ batchId, lectureId, formData }) =>
      teacherApi.uploadAttendanceCSV(batchId, lectureId, formData),
    onSuccess: (_, { batchId }) => {
      queryClient.invalidateQueries({ queryKey: ['lectures', batchId] });
    },
  });
}

export function useAttendanceResults(batchId, lectureId) {
  return useQuery({
    queryKey: ['attendance', batchId, lectureId],
    queryFn: () => teacherApi.uploadAttendanceCSV(batchId, lectureId, null),
    enabled: false, // Only fetch on demand after upload
  });
}
