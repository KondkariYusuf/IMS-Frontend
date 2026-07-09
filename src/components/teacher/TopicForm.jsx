import { useForm } from 'react-hook-form';
import Input from '../common/Input';
import Button from '../common/Button';

export default function TopicForm({ onSubmit, onCancel, defaultValues }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues });
  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <Input label="Topic Title" name="title" required error={errors.title?.message} {...register('title', { required: 'Required' })} />
      <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end' }}>
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">{defaultValues ? 'Update' : 'Create'} Topic</Button>
      </div>
    </form>
  );
}
