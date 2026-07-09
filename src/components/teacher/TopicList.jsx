import { mockTopics } from '../../api/mockData';
import { BookOpen, Check, ChevronRight } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { Plus } from 'lucide-react';

export default function TopicList({ batchId, onAdd, onSelect }) {
  const topics = mockTopics.filter((t) => t.batchId === (batchId || 'batch-001'));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>Topics</h3>
        <Button variant="primary" size="sm" onClick={onAdd}><Plus size={16} /> Add Topic</Button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
        {topics.map((topic) => (
          <div key={topic.id} onClick={() => onSelect?.(topic)}
            style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
              padding: 'var(--space-md) var(--space-lg)',
              border: 'var(--border-width) solid var(--border-color)',
              backgroundColor: 'var(--color-surface)', cursor: 'pointer',
              transition: 'background-color 150ms',
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-bg)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-surface)'}
          >
            <span style={{ fontWeight: 'var(--font-bold)', color: 'var(--color-accent)', minWidth: '24px' }}>
              {topic.order}.
            </span>
            <BookOpen size={18} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-sm)' }}>{topic.title}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                {topic.lectureCount} lectures · {topic.notesCount} notes
              </div>
            </div>
            {topic.completed ? (
              <Badge variant="success"><Check size={12} /> Done</Badge>
            ) : (
              <Badge variant="neutral">In Progress</Badge>
            )}
            <ChevronRight size={18} style={{ color: 'var(--color-neutral)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
