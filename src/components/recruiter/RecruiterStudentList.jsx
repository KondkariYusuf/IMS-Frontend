import { mockStudents } from '../../api/mockData';
import RecruiterStudentCard from './RecruiterStudentCard';

export default function RecruiterStudentList({ onStudentClick }) {
  const students = mockStudents.filter(s => s.status === 'active');

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: 'var(--space-xl)'
    }}>
      {students.map((student) => (
        <RecruiterStudentCard key={student.id} student={student} onClick={onStudentClick} />
      ))}
    </div>
  );
}
