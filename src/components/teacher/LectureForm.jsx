import { useForm } from 'react-hook-form';
import Input from '../common/Input';
import Select from '../common/Select';
import DatePicker from '../common/DatePicker';
import Button from '../common/Button';
import { mockTopics } from '../../api/mockData';

export default function LectureForm({ batchId, onSubmit, onCancel }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const topicOpts = mockTopics.filter((t) => t.batchId === (batchId || 'batch-001')).map((t) => ({ value: t.id, label: t.title }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <Input label="Lecture Title" name="title" required error={errors.title?.message} {...register('title', { required: 'Required' })} />
      <Select label="Topic" name="topicId" required options={topicOpts} {...register('topicId', { required: 'Required' })} />
      <DatePicker label="Date" name="date" required {...register('date', { required: 'Required' })} />
      <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end' }}>
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">Create Lecture</Button>
      </div>
    </form>
  );
}
