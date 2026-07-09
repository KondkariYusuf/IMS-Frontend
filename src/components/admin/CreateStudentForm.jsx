import { useForm } from 'react-hook-form';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { mockBatches } from '../../api/mockData';

export default function CreateStudentForm({ onSubmit, onCancel }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const batchOptions = mockBatches.map((b) => ({ value: b.id, label: b.name }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <Input label="Full Name" name="name" required error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
      <Input label="Email" name="email" type="email" required error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
      <Select label="Batch" name="batchId" required options={batchOptions} error={errors.batchId?.message} {...register('batchId', { required: 'Batch is required' })} />
      <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end' }}>
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">Add Student</Button>
      </div>
    </form>
  );
}
