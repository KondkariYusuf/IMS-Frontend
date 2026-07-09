import { useState } from 'react';
import TeacherTable from '../../components/admin/TeacherTable';
import EditTeacherModal from '../../components/admin/EditTeacherModal';

export default function AdminTeachers() {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const handleAdd = () => {
    setSelectedTeacher(null);
    setEditModalOpen(true);
  };

  const handleEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setEditModalOpen(true);
  };

  return (
    <div>
      <TeacherTable onAdd={handleAdd} onEdit={handleEdit} />
      <EditTeacherModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        teacher={selectedTeacher}
      />
    </div>
  );
}
