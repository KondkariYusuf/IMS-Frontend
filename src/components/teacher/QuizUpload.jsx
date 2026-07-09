import FileUpload from '../common/FileUpload';
import { CSV_ACCEPT } from '../../utils/constants';
import { mockQuizResults } from '../../api/mockData';
import DataTable from '../common/DataTable';

export function QuizCSVUpload({ onUpload }) {
  return <FileUpload label="Upload Quiz CSV" accept={CSV_ACCEPT} onFileSelect={onUpload} />;
}

export function QuizResultTable() {
  const columns = [
    { key: 'studentName', label: 'Student' },
    { key: 'score', label: 'Score', render: (v, row) => <strong>{v}/{row.maxScore}</strong> },
  ];
  return <DataTable columns={columns} data={mockQuizResults} searchable={false} pageSize={20} />;
}
