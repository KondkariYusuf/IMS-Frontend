import { Award, Target, CalendarDays, Activity } from 'lucide-react';
import StatCard from '../common/StatCard';
import { formatPercent } from '../../utils/formatters';

export default function StudentDashboardStats({ stats }) {
  const data = stats || {
    attendancePercent: 88,
    overallScore: 82.5,
    rank: 4,
    totalStudents: 25,
    nextLecture: 'React Router',
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-lg)' }}>
      <StatCard
        label="Overall Score"
        value={data.overallScore.toFixed(1)}
        icon={Target}
        trend={2.5}
        trendLabel="vs last week"
        accent
        className="student-block-hover"
      />
      <StatCard
        label="Batch Rank"
        value={`${data.rank} / ${data.totalStudents}`}
        icon={Award}
        className="student-block-hover"
      />
      <StatCard
        label="Attendance"
        value={formatPercent(data.attendancePercent, 0)}
        icon={Activity}
        trend={data.attendancePercent >= 80 ? 1 : -1}
        trendLabel={data.attendancePercent >= 80 ? 'Good' : 'Needs attention'}
        className="student-block-hover"
      />
      <StatCard
        label="Up Next"
        value={data.nextLecture}
        icon={CalendarDays}
        className="student-block-hover"
      />
    </div>
  );
}
