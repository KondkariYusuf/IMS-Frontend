import {
  Link2,
  Pencil,
  Plus,
  Settings,
  Square,
  Trash2,
} from 'lucide-react';

import DataTable from '../common/DataTable';
import Badge from '../common/Badge';
import Button from '../common/Button';

import { formatDate } from '../../utils/formatters';

export default function BatchTable({
  batches = [],
  onAdd,
  onEdit,
  onConfig,
  onCloseBatch,
  onGenerateLink,
  onRevokeLink,
  processingBatchId = null,
}) {
  const columns = [
    {
      key: 'name',
      label: 'Batch Name',
      render: (value) => (
        <strong>{value || '—'}</strong>
      ),
    },
    {
      key: 'teacherIds',
      label: 'Teachers',
      render: (value) =>
        Array.isArray(value)
          ? value.length
          : 0,
    },
    {
      key: 'studentIds',
      label: 'Students',
      render: (value) =>
        Array.isArray(value)
          ? value.length
          : 0,
    },
    {
      key: 'startDate',
      label: 'Start',
      render: (value) =>
        value ? formatDate(value) : '—',
    },
    {
      key: 'endDate',
      label: 'End',
      render: (value) =>
        value ? formatDate(value) : '—',
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge
          variant={
            value === 'ongoing'
              ? 'success'
              : value === 'completed'
                ? 'neutral'
                : 'accent'
          }
          dot
        >
          {value || 'upcoming'}
        </Badge>
      ),
    },
    {
      key: 'recruiterLinkActive',
      label: 'Recruiter Link',
      render: (value) => (
        <Badge
          variant={
            value ? 'success' : 'neutral'
          }
          dot
        >
          {value ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => {
        const batchId =
          row._id || row.id;

        const isProcessing =
          processingBatchId === batchId;

        const isCompleted =
          row.status === 'completed';

        return (
          <div
            style={{
              display: 'flex',
              gap: 'var(--space-xs)',
              flexWrap: 'wrap',
            }}
          >
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onEdit?.(row)}
              disabled={isProcessing}
              title="Edit batch"
            >
              <Pencil size={14} />
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                onConfig?.(row)
              }
              disabled={isProcessing}
              title="Batch scoring configuration"
            >
              <Settings size={14} />
            </Button>

            {!isCompleted && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  onCloseBatch?.(row)
                }
                disabled={isProcessing}
                title="Close batch"
              >
                <Square size={14} />
              </Button>
            )}

            {row.recruiterLinkActive ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  onRevokeLink?.(row)
                }
                disabled={isProcessing}
                title="Revoke recruiter link"
              >
                <Trash2 size={14} />
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  onGenerateLink?.(row)
                }
                disabled={isProcessing}
                title="Generate recruiter link"
              >
                <Link2 size={14} />
              </Button>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={batches}
      searchPlaceholder="Search batches..."
      toolbarActions={
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={onAdd}
        >
          <Plus size={16} />
          New Batch
        </Button>
      }
    />
  );
}