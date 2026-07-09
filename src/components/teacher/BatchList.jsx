import { useNavigate } from 'react-router-dom';
import { mockBatches } from '../../api/mockData';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate } from '../../utils/formatters';

export default function BatchList() {
  const navigate = useNavigate();
  const batches = mockBatches.filter((b) => b.teacherId === 'teacher-001');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)' }}>
      {batches.map((batch) => (
        <Card key={batch.id} onClick={() => navigate(`/teacher/batches/${batch.id}`)} title={batch.name}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{batch.studentCount} students</span>
              <Badge variant={batch.status === 'active' ? 'success' : 'neutral'} dot>{batch.status}</Badge>
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
              {formatDate(batch.startDate)} — {formatDate(batch.endDate)}
            </div>
            <div style={{ fontSize: 'var(--text-sm)' }}>{batch.lectureCount} lectures</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
