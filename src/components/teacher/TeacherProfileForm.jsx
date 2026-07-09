import { useForm } from 'react-hook-form';
import Input from '../common/Input';
import Button from '../common/Button';

export default function TeacherProfileForm({ profile, onSave }) {
  const { register, handleSubmit } = useForm({ defaultValues: profile || {} });
  return (
    <form onSubmit={handleSubmit(onSave)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', maxWidth: '500px' }}>
      <Input label="Name" name="name" {...register('name')} />
      <Input label="Email" name="email" type="email" disabled {...register('email')} />
      <Input label="Phone" name="phone" {...register('phone')} />
      <Input label="Specialization" name="specialization" {...register('specialization')} />
      <Button variant="primary" type="submit">Save Profile</Button>
    </form>
  );
}
