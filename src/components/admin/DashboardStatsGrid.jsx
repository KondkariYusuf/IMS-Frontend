import { Users, GraduationCap, Layers, BarChart3 } from 'lucide-react';
import StatCard from '../common/StatCard';
import { mockAdminDashboardStats } from '../../api/mockData';

export default function DashboardStatsGrid() {
  const stats = mockAdminDashboardStats;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-lg)' }}>
      <StatCard label="Total Batches" value={stats.totalBatches} icon={Layers} trend={12} trendLabel="+1 this month" />
      <StatCard label="Active Batches" value={stats.activeBatches} icon={Layers} accent />
      <StatCard label="Total Students" value={stats.totalStudents} icon={Users} trend={25} />
      <StatCard label="Total Teachers" value={stats.totalTeachers} icon={GraduationCap} />
    </div>
  );
}
