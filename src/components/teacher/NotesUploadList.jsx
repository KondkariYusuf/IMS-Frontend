import { FileText } from 'lucide-react';
import FileUpload from '../common/FileUpload';

export default function NotesUploadList({ topicTitle = 'Topic' }) {
  const mockNotes = [
    { id: 'note-1', filename: 'Week1-Intro-Slides.pdf', uploadedAt: '2026-01-12' },
    { id: 'note-2', filename: 'HTML-Cheatsheet.pdf', uploadedAt: '2026-01-14' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <h4 style={{ fontWeight: 'var(--font-bold)' }}>Notes for {topicTitle}</h4>
      {mockNotes.map((note) => (
        <div key={note.id} style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
          padding: 'var(--space-sm) var(--space-md)', border: '2px solid var(--color-neutral)',
        }}>
          <FileText size={16} style={{ color: 'var(--color-accent)' }} />
          <span style={{ flex: 1, fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>{note.filename}</span>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{note.uploadedAt}</span>
        </div>
      ))}
      <FileUpload label="Upload New Notes" accept=".pdf,.doc,.docx,.ppt,.pptx" />
    </div>
  );
}
