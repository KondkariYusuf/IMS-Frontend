import Modal from '../common/Modal';
import CreateTeacherForm from './CreateTeacherForm';

export default function EditTeacherModal({ isOpen, onClose, teacher, onSave }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Teacher" size="md">
      <CreateTeacherForm
        onSubmit={(data) => { onSave?.({ id: teacher?.id, data }); onClose(); }}
        onCancel={onClose}
      />
    </Modal>
  );
}
