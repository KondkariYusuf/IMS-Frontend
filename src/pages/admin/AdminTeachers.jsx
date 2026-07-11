import { useState } from 'react';

import { mockTeachers } from '../../api/mockData';

import TeacherTable from '../../components/admin/TeacherTable';
import EditTeacherModal from '../../components/admin/EditTeacherModal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Badge from '../../components/common/Badge';

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState(mockTeachers);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [teacherToDelete, setTeacherToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const handleAdd = () => {
    setSelectedTeacher(null);
    setSuccessMessage('');
    setModalOpen(true);
  };

  const handleEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setSuccessMessage('');
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTeacher(null);
  };

  const handleSave = ({ id, data, mode }) => {
    if (mode === 'edit' && id) {
      setTeachers((currentTeachers) =>
        currentTeachers.map((teacher) =>
          teacher.id === id
            ? {
              ...teacher,
              ...data,
            }
            : teacher
        )
      );

      setSuccessMessage('Teacher updated successfully.');
      return;
    }

    const newTeacher = {
      id: `teacher-${Date.now()}`,
      ...data,
      batchCount: 0,
      createdAt: new Date().toISOString(),
    };

    setTeachers((currentTeachers) => [
      newTeacher,
      ...currentTeachers,
    ]);

    setSuccessMessage(
      `Teacher created successfully. Login credentials will be emailed to ${data.email} after backend integration.`
    );
  };

  const handleDelete = () => {
    if (!teacherToDelete) {
      return;
    }

    setTeachers((currentTeachers) =>
      currentTeachers.filter(
        (teacher) => teacher.id !== teacherToDelete.id
      )
    );

    setSuccessMessage(
      `${teacherToDelete.name} was removed successfully.`
    );

    setTeacherToDelete(null);
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-md)',
        }}
      >
        {successMessage && (
          <Badge variant="success">
            {successMessage}
          </Badge>
        )}

        <TeacherTable
          teachers={teachers}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={setTeacherToDelete}
        />
      </div>

      <EditTeacherModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        teacher={selectedTeacher}
        onSave={handleSave}
      />

      <ConfirmDialog
        isOpen={Boolean(teacherToDelete)}
        title="Delete Teacher"
        message={
          teacherToDelete
            ? `Delete "${teacherToDelete.name}"?`
            : ''
        }
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setTeacherToDelete(null)}
      />
    </>
  );
}