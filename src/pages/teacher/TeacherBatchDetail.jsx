import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Tabs from '../../components/common/Tabs';
import TopicList from '../../components/teacher/TopicList';
import LectureList from '../../components/teacher/LectureList';
import { AttendanceResultTable, AttendanceCSVUpload } from '../../components/teacher/AttendanceUpload';
import { QuizResultTable, QuizCSVUpload } from '../../components/teacher/QuizUpload';

export default function TeacherBatchDetail() {
  const { id } = useParams();
  
  const tabs = [
    {
      label: 'Topics & Materials',
      content: <TopicList batchId={id} />
    },
    {
      label: 'Lectures',
      content: <LectureList batchId={id} />
    },
    {
      label: 'Attendance',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          <AttendanceCSVUpload />
          <AttendanceResultTable />
        </div>
      )
    },
    {
      label: 'Quizzes',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          <QuizCSVUpload />
          <QuizResultTable />
        </div>
      )
    }
  ];

  return (
    <div>
      <Tabs tabs={tabs} />
    </div>
  );
}
