import { useQuery } from '@tanstack/react-query';
import * as adminApi from '../api/adminApi';
import * as studentApi from '../api/studentApi';
import * as teacherApi from '../api/teacherApi';

export function useAdminDashboard() {
  return useQuery({
    queryKey: ['adminDashboard'],
    queryFn: adminApi.getDashboardStats,
  });
}

export function useTeacherDashboard() {
  return useQuery({
    queryKey: ['teacherDashboard'],
    queryFn: teacherApi.getTeacherBatches,
  });
}

export function useStudentDashboard() {
  return useQuery({
    queryKey: ['studentDashboard'],
    queryFn: studentApi.getStudentDashboard,
  });
}
