import { mockTeachers } from '../../api/mockData';
import DataTable from '../common/DataTable';
import Badge from '../common/Badge';
import { formatDate } from '../../utils/formatters';
import Button from '../common/Button';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function TeacherTable({ onAdd, onEdit, onDelete }) {
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'specialization', label: 'Specialization' },
    {
      key: 'batchCount',
      label: 'Batches',
      render: (val) => <Badge variant="accent">{val}</Badge>,
    },
    {
      key: 'createdAt',
      label: 'Joined',
      render: (val) => formatDate(val),
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => (
        <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
          <Button variant="ghost" size="sm" onClick={() => onEdit?.(row)}>
            <Pencil size={14} />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete?.(row)}>
            <Trash2 size={14} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={mockTeachers}
      searchPlaceholder="Search teachers..."
      toolbarActions={
        <Button variant="primary" size="sm" onClick={onAdd}>
          <Plus size={16} /> Add Teacher
        </Button>
      }
    />
  );
}
