import StudentTopicList from '../../components/student/StudentTopicList';

export default function StudentCurriculumPage() {
  return (
    <div style={{ padding: 'var(--space-xl)' }}>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-black)', marginBottom: 'var(--space-xl)', color: 'var(--color-primary)' }}>Curriculum</h1>
      <StudentTopicList />
    </div>
  );
}
