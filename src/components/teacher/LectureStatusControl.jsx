import { LECTURE_STATUS } from '../../utils/constants';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { Play, CheckCircle, XCircle } from 'lucide-react';

const TRANSITIONS = {
  scheduled: [{ to: 'in_progress', label: 'Start', icon: Play, variant: 'primary' }],
  in_progress: [
    { to: 'completed', label: 'Complete', icon: CheckCircle, variant: 'primary' },
    { to: 'cancelled', label: 'Cancel', icon: XCircle, variant: 'danger' },
  ],
  completed: [],
  cancelled: [],
};

const STATUS_VARIANTS = { scheduled: 'info', in_progress: 'warning', completed: 'success', cancelled: 'error' };

export default function LectureStatusControl({ status, onStatusChange }) {
  const transitions = TRANSITIONS[status] || [];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
      <Badge variant={STATUS_VARIANTS[status] || 'neutral'} dot>
        {status?.replace('_', ' ')}
      </Badge>
      {transitions.map((t) => (
        <Button key={t.to} variant={t.variant} size="sm" onClick={() => onStatusChange?.(t.to)}>
          <t.icon size={14} /> {t.label}
        </Button>
      ))}
    </div>
  );
}
