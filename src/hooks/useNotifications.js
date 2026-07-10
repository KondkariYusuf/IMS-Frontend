import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as studentApi from '../api/studentApi';

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: studentApi.getNotifications,
    refetchInterval: 15000, // Poll every 15s for new notifications
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => studentApi.markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => studentApi.markAllNotificationsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}
