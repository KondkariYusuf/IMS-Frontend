import {
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';

import { mockTeachers } from '../../api/mockData';
import { formatDate } from '../../utils/formatters';

import DataTable from '../common/DataTable';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function TeacherTable({
  teachers = mockTeachers,
  onAdd,
  onEdit,
  onDelete,
}) {
  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (value) => <strong>{value}</strong>,
    },
    {
      key: 'email',
      label: 'Email',
    },
    {
      key: 'specialization',
      label: 'Specialization',
    },
    {
      key: 'batchCount',
      label: 'Batches',
      render: (value) => (
        <Badge variant="accent">
          {value ?? 0}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      label: 'Joined',
      render: (value) =>
        value ? formatDate(value) : '—',
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => (
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-xs)',
          }}
        >
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(row)}
            aria-label={`Edit ${row.name}`}
          >
            <Pencil size={14} />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(row)}
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 size={14} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={teachers}
      searchPlaceholder="Search teachers..."
      toolbarActions={
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={onAdd}
        >
          <Plus size={16} />
          Add Teacher
        </Button>
      }
    />
  );
}