import { Clock, Upload } from 'lucide-react';
import Card from '../common/Card';

export default function PendingUploadsList() {
  const pendingItems = [
    { id: 1, type: 'Attendance', lecture: 'React Components & JSX', date: '2026-02-02' },
    { id: 2, type: 'Quiz', lecture: 'React Components & JSX', date: '2026-02-02' },
  ];

  return (
    <Card title="Pending Uploads">
      {pendingItems.length === 0 ? (
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>All uploads are up to date!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {pendingItems.map((item) => (
            <div key={item.id} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
              padding: 'var(--space-sm) var(--space-md)', border: '2px solid var(--color-warning)',
              backgroundColor: 'var(--color-warning-bg)',
            }}>
              <Upload size={16} style={{ color: 'var(--color-warning)' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)' }}>
                  {item.type} — {item.lecture}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                  <Clock size={10} style={{ display: 'inline', verticalAlign: 'middle' }} /> {item.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
