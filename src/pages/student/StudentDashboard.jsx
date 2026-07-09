import { useState } from 'react';
import StudentDashboardStats from '../../components/student/StudentDashboardStats';
import PerformanceChart from '../../components/student/PerformanceChart';
import StudentUpcomingLectures from '../../components/student/StudentUpcomingLectures';
import StudentTopicList from '../../components/student/StudentTopicList';
import Tabs from '../../components/common/Tabs';
import Card from '../../components/common/Card';

export default function StudentDashboard() {
  const tabs = [
    {
      label: 'Overview',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
          <StudentDashboardStats />
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-xl)' }}>
            <PerformanceChart />
            <StudentUpcomingLectures />
          </div>
        </div>
      )
    },
    {
      label: 'Course Material',
      content: <StudentTopicList />
    },
    {
      label: 'Assignments & Feedback',
      content: (
        <Card title="Recent Feedback">
          <p style={{ color: 'var(--color-text-secondary)' }}>No recent assignments graded yet.</p>
        </Card>
      )
    }
  ];

  return (
    <div>
      <Tabs tabs={tabs} />
    </div>
  );
}
