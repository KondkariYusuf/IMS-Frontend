import { Download } from 'lucide-react';

import { mockAuditLog } from '../../api/mockData';
import DataTable from '../common/DataTable';
import Badge from '../common/Badge';
import Button from '../common/Button';

import { formatDateTime } from '../../utils/formatters';

const ACTION_VARIANTS = {
  mark_override: 'warning',
  student_created: 'success',
  batch_created: 'info',
  lecture_status_changed: 'accent',
  attendance_uploaded: 'success',
  assignment_submitted: 'info',
  recruiter_link_generated: 'accent',
  recalculation_triggered: 'warning',
};

function escapeCSVValue(value) {
  const stringValue =
    value === null || value === undefined
      ? ''
      : String(value);

  return `"${stringValue.replace(/"/g, '""')}"`;
}

function downloadAuditLogCSV() {
  const headers = [
    'Time',
    'Action',
    'Actor',
    'Role',
    'Target',
    'Details',
  ];

  const rows = mockAuditLog.map((entry) => [
    entry.timestamp,
    entry.action,
    entry.actor,
    entry.actorRole,
    entry.target,
    entry.details,
  ]);

  const csv = [
    headers.map(escapeCSVValue).join(','),
    ...rows.map((row) =>
      row.map(escapeCSVValue).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csv], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = `audit-log-${new Date().toISOString().split('T')[0]
    }.csv`;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}

export default function AuditLogTable({ onExport }) {
  const handleExport = () => {
    if (typeof onExport === 'function') {
      onExport(mockAuditLog);
      return;
    }

    downloadAuditLogCSV();
  };

  const columns = [
    {
      key: 'timestamp',
      label: 'Time',
      render: (value) => formatDateTime(value),
    },
    {
      key: 'action',
      label: 'Action',
      render: (value) => (
        <Badge
          variant={
            ACTION_VARIANTS[value] || 'neutral'
          }
        >
          {value.replace(/_/g, ' ')}
        </Badge>
      ),
    },
    {
      key: 'actor',
      label: 'Actor',
    },
    {
      key: 'actorRole',
      label: 'Role',
      render: (value) => (
        <Badge variant="neutral">{value}</Badge>
      ),
    },
    {
      key: 'target',
      label: 'Target',
    },
    {
      key: 'details',
      label: 'Details',
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={mockAuditLog}
      searchPlaceholder="Filter audit log..."
      toolbarActions={
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={handleExport}
        >
          <Download size={16} />
          Export CSV
        </Button>
      }
    />
  );
}