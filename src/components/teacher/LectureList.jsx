import { mockLectures } from '../../api/mockData';
import DataTable from '../common/DataTable';
import Badge from '../common/Badge';
import { formatDateTime } from '../../utils/formatters';
import Button from '../common/Button';
import { Plus } from 'lucide-react';

const STATUS_VARIANTS = { scheduled: 'info', in_progress: 'warning', completed: 'success', cancelled: 'error' };

export default function LectureList({ batchId, onAdd, onSelect }) {
  const lectures = mockLectures.filter((l) => l.batchId === (batchId || 'batch-001'));
  const columns = [
    { key: 'title', label: 'Lecture' },
    { key: 'date', label: 'Date', render: (v) => formatDateTime(v) },
    { key: 'status', label: 'Status', render: (v) => <Badge variant={STATUS_VARIANTS[v] || 'neutral'}>{v.replace('_', ' ')}</Badge> },
    { key: 'attendanceCount', label: 'Attendance', render: (v) => v ?? '—' },
    { key: 'avgQuizScore', label: 'Avg Quiz', render: (v) => v ? `${v.toFixed(1)}` : '—' },
    { key: 'avgAssignmentScore', label: 'Avg Assignment', render: (v) => v ? `${v.toFixed(1)}` : '—' },
  ];

  return (
    <DataTable columns={columns} data={lectures} searchPlaceholder="Search lectures..." onRowClick={onSelect}
      toolbarActions={<Button variant="primary" size="sm" onClick={onAdd}><Plus size={16} /> New Lecture</Button>}
    />
  );
}
