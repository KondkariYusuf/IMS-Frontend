import { useForm } from 'react-hook-form';
import Input from '../common/Input';
import Select from '../common/Select';
import DatePicker from '../common/DatePicker';
import Button from '../common/Button';
import { mockTeachers } from '../../api/mockData';

export default function CreateBatchForm({ onSubmit, onCancel }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const teacherOpts = mockTeachers.map((t) => ({ value: t.id, label: t.name }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <Input label="Batch Name" name="name" required error={errors.name?.message} {...register('name', { required: 'Required' })} />
      <Select label="Teacher" name="teacherId" required options={teacherOpts} error={errors.teacherId?.message} {...register('teacherId', { required: 'Required' })} />
      <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
        <DatePicker label="Start Date" name="startDate" required error={errors.startDate?.message} {...register('startDate', { required: 'Required' })} />
        <DatePicker label="End Date" name="endDate" required error={errors.endDate?.message} {...register('endDate', { required: 'Required' })} />
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end' }}>
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">Create Batch</Button>
      </div>
    </form>
  );
}
