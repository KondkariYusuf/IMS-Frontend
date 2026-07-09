import { useState } from 'react';
import StudentTable from '../../components/admin/StudentTable';
import BulkUploadCSVModal from '../../components/admin/BulkUploadCSVModal';
import Modal from '../../components/common/Modal';
import CreateStudentForm from '../../components/admin/CreateStudentForm';

export default function AdminStudents() {
  const [bulkModalOpen, setBulkModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  return (
    <div>
      <StudentTable
        onAdd={() => setAddModalOpen(true)}
        onBulkUpload={() => setBulkModalOpen(true)}
      />

      <BulkUploadCSVModal
        isOpen={bulkModalOpen}
        onClose={() => setBulkModalOpen(false)}
      />

      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add Student" size="md">
        <CreateStudentForm onCancel={() => setAddModalOpen(false)} onSubmit={() => setAddModalOpen(false)} />
      </Modal>
    </div>
  );
}
