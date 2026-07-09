import { useState } from 'react';
import BatchTable from '../../components/admin/BatchTable';
import Modal from '../../components/common/Modal';
import CreateBatchForm from '../../components/admin/CreateBatchForm';

export default function AdminBatches() {
  const [addModalOpen, setAddModalOpen] = useState(false);

  return (
    <div>
      <BatchTable onAdd={() => setAddModalOpen(true)} />

      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Create Batch" size="md">
        <CreateBatchForm onCancel={() => setAddModalOpen(false)} onSubmit={() => setAddModalOpen(false)} />
      </Modal>
    </div>
  );
}
