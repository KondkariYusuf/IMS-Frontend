import FileUpload from '../common/FileUpload';
import { CSV_ACCEPT } from '../../utils/constants';
import { mockAttendance } from '../../api/mockData';
import DataTable from '../common/DataTable';
import Badge from '../common/Badge';

const STATUS_VARIANTS = { present: 'success', absent: 'error', late: 'warning', excused: 'info' };

export function AttendanceCSVUpload({ onUpload }) {
  return <FileUpload label="Upload Attendance CSV" accept={CSV_ACCEPT} onFileSelect={onUpload} />;
}

export function AttendanceResultTable() {
  const columns = [
    { key: 'studentName', label: 'Student' },
    { key: 'status', label: 'Status', render: (v) => <Badge variant={STATUS_VARIANTS[v] || 'neutral'}>{v}</Badge> },
  ];
  return <DataTable columns={columns} data={mockAttendance} searchable={false} pageSize={20} />;
}
