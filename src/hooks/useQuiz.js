import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as teacherApi from '../api/teacherApi';

export function useUploadQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ batchId, lectureId, formData }) =>
      teacherApi.uploadQuizCSV(batchId, lectureId, formData),
    onSuccess: (_, { batchId }) => {
      queryClient.invalidateQueries({ queryKey: ['lectures', batchId] });
    },
  });
}
