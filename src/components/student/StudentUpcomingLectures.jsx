import { mockLectures } from '../../api/mockData';
import Card from '../common/Card';
import { formatDateTime } from '../../utils/formatters';
import Badge from '../common/Badge';

export default function StudentUpcomingLectures({ batchId }) {
  const upcoming = mockLectures
    .filter((l) => l.batchId === (batchId || 'batch-001') && l.status === 'scheduled')
    .slice(0, 3);

  return (
    <Card title="Upcoming Lectures">
      {upcoming.length === 0 ? (
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>No upcoming lectures.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {upcoming.map((lecture) => (
            <div key={lecture.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: 'var(--space-sm) var(--space-md)',
              border: '2px solid var(--color-neutral)',
            }}>
              <div>
                <div style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-sm)' }}>{lecture.title}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                  {formatDateTime(lecture.date)}
                </div>
              </div>
              <Badge variant="info">Scheduled</Badge>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
