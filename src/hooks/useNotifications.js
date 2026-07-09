import { useQuery } from '@tanstack/react-query';
import * as studentApi from '../api/studentApi';

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: studentApi.getNotifications,
    refetchInterval: 30000, // Poll every 30s for new notifications
  });
}
