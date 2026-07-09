import { ArrowUp, ArrowDown, GripVertical } from 'lucide-react';
import { mockTopics } from '../../api/mockData';
import { IconButton } from '../common/Button';

export default function TopicReorderList({ batchId, onReorder }) {
  const topics = mockTopics.filter((t) => t.batchId === (batchId || 'batch-001'));

  const moveUp = (index) => {
    if (index <= 0) return;
    const reordered = [...topics];
    [reordered[index - 1], reordered[index]] = [reordered[index], reordered[index - 1]];
    onReorder?.(reordered.map((t) => t.id));
  };

  const moveDown = (index) => {
    if (index >= topics.length - 1) return;
    const reordered = [...topics];
    [reordered[index], reordered[index + 1]] = [reordered[index + 1], reordered[index]];
    onReorder?.(reordered.map((t) => t.id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
      {topics.map((topic, i) => (
        <div key={topic.id} style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
          padding: 'var(--space-sm) var(--space-md)', border: '2px solid var(--color-neutral)',
          backgroundColor: 'var(--color-surface)',
        }}>
          <GripVertical size={16} style={{ color: 'var(--color-neutral)', cursor: 'grab' }} />
          <span style={{ fontWeight: 'var(--font-bold)', color: 'var(--color-accent)', minWidth: '20px' }}>{i + 1}</span>
          <span style={{ flex: 1, fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>{topic.title}</span>
          <IconButton icon={ArrowUp} size="sm" label="Move up" onClick={() => moveUp(i)} disabled={i === 0} />
          <IconButton icon={ArrowDown} size="sm" label="Move down" onClick={() => moveDown(i)} disabled={i === topics.length - 1} />
        </div>
      ))}
    </div>
  );
}
