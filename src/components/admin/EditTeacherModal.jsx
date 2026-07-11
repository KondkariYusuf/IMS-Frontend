import Modal from '../common/Modal';
import CreateTeacherForm from './CreateTeacherForm';

export default function EditTeacherModal({
  isOpen,
  onClose,
  teacher,
  onSave,
}) {
  const isEditing = Boolean(teacher);

  const handleSubmit = async (data) => {
    await onSave?.({
      id: teacher?.id || null,
      data,
      mode: isEditing ? 'edit' : 'create',
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Teacher' : 'Add Teacher'}
      size="md"
    >
      <CreateTeacherForm
        defaultValues={
          isEditing
            ? {
              name: teacher.name || '',
              email: teacher.email || '',
              phone: teacher.phone || '',
              specialization: teacher.specialization || '',
            }
            : null
        }
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  );
}