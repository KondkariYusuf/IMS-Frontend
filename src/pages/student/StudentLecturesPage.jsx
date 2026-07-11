import StudentUpcomingLectures from '../../components/student/StudentUpcomingLectures';

export default function StudentLecturesPage() {
  return (
    <div style={{ padding: 'var(--space-xl)' }}>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-black)', marginBottom: 'var(--space-xl)', color: 'var(--color-primary)' }}>Lectures</h1>
      <StudentUpcomingLectures />
    </div>
  );
}
