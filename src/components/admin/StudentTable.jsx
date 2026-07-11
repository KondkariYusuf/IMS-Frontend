import { mockStudents } from '../../api/mockData';
import DataTable from '../common/DataTable';
import Badge from '../common/Badge';
import { formatPercent } from '../../utils/formatters';
import Button from '../common/Button';
import { Plus, Upload } from 'lucide-react';

export default function StudentTable({ onAdd, onBulkUpload }) {
  const columns = [
    { key: 'rank', label: '#', render: (v) => <strong>{v}</strong> },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'batchName', label: 'Batch' },
    { key: 'totalMarks', label: 'Score', render: (v) => <strong style={{ color: 'var(--color-accent)' }}>{v}</strong> },
    { key: 'attendancePercent', label: 'Attendance', render: (v) => formatPercent(v, 0) },
    {
      key: 'status',
      label: 'Status',
      render: (v) => <Badge variant={v === 'active' ? 'success' : 'neutral'} dot>{v}</Badge>,
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={mockStudents}
      searchPlaceholder="Search students..."
      toolbarActions={
        <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
          <Button variant="secondary" size="sm" onClick={onBulkUpload}>
            <Upload size={16} /> CSV Upload
          </Button>
          <Button variant="primary" size="sm" onClick={onAdd}>
            <Plus size={16} /> Add Student
          </Button>
        </div>
      }
    />
  );
}
