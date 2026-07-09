import { Users, BarChart3, ClipboardList } from 'lucide-react';
import StatCard from '../common/StatCard';

export default function PerLectureSummaryCard({ lecture }) {
  const data = lecture || { title: 'Intro to HTML', attendanceCount: 6, avgQuizScore: 85.2, avgAssignmentScore: 78.5 };
  return (
    <div>
      <h4 style={{ fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-md)' }}>{data.title}</h4>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
        <StatCard label="Attendance" value={data.attendanceCount ?? '—'} icon={Users} />
        <StatCard label="Avg Quiz" value={data.avgQuizScore?.toFixed(1) ?? '—'} icon={BarChart3} accent />
        <StatCard label="Avg Assignment" value={data.avgAssignmentScore?.toFixed(1) ?? '—'} icon={ClipboardList} />
      </div>
    </div>
  );
}
