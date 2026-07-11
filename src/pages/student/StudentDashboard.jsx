import { motion } from 'framer-motion';
import StudentDashboardStats from '../../components/student/StudentDashboardStats';
import PerformanceChart from '../../components/student/PerformanceChart';
import StudentUpcomingLectures from '../../components/student/StudentUpcomingLectures';

export default function StudentDashboard() {
  return (
    <div style={{ padding: 'var(--space-xl)', overflow: 'hidden' }}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}
      >
        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-black)', color: 'var(--color-primary)' }}>Overview</h1>
        
        <StudentDashboardStats />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
          <PerformanceChart />
          <StudentUpcomingLectures />
        </div>
      </motion.div>
    </div>
  );
}
