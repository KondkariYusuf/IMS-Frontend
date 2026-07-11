import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import { mockTopics } from '../../api/mockData';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';

export default function StudentTopicList({ batchId }) {
  const topics = mockTopics.filter((t) => t.batchId === (batchId || 'batch-001'));
  const [expanded, setExpanded] = useState({});

  const toggle = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>Course Material</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
        {topics.map((topic) => {
          const isExpanded = !!expanded[topic.id];
          return (
            <div key={topic.id} className="student-block-hover" style={{ border: '2px solid var(--color-ink)', backgroundColor: 'var(--color-surface)' }}>
              <div
                onClick={() => toggle(topic.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md)',
                  cursor: 'pointer', backgroundColor: isExpanded ? 'var(--color-bg)' : 'transparent',
                }}
              >
                {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                <BookOpen size={20} style={{ color: 'var(--color-accent)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'var(--font-bold)' }}>{topic.title}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                    {topic.lectureCount} lectures
                  </div>
                </div>
                <div style={{ width: '100px' }}>
                  <ProgressBar value={topic.completed ? 100 : 40} showValue={false} size="sm" />
                </div>
                {topic.completed ? <Badge variant="success">Done</Badge> : <Badge variant="neutral">Active</Badge>}
              </div>

              {isExpanded && (
                <div style={{ padding: 'var(--space-md)', borderTop: '2px solid var(--color-ink)', backgroundColor: 'var(--color-surface)' }}>
                  <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-sm)' }}>Notes & Resources</h4>
                  {topic.notesCount > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                      {[1, 2].map((n) => (
                        <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', padding: 'var(--space-xs) 0' }}>
                          <FileText size={16} style={{ color: 'var(--color-info)' }} />
                          <a href="#" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink)', textDecoration: 'underline' }}>
                            {topic.title.replace(/\s+/g, '')}_Resource_0{n}.pdf
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>No resources uploaded yet.</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
