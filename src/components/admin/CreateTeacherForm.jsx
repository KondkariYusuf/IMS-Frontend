import { useForm } from 'react-hook-form';
import Input from '../common/Input';
import Button from '../common/Button';

export default function CreateTeacherForm({ onSubmit, onCancel }) {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onFormSubmit = (data) => {
    onSubmit?.(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
      <Input
        label="Full Name"
        name="name"
        required
        placeholder="e.g. John Smith"
        error={errors.name?.message}
        {...register('name', { required: 'Name is required' })}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        placeholder="john.smith@ims.dev"
        error={errors.email?.message}
        {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
      />
      <Input
        label="Phone"
        name="phone"
        placeholder="+1-555-0100"
        error={errors.phone?.message}
        {...register('phone')}
      />
      <Input
        label="Specialization"
        name="specialization"
        required
        placeholder="e.g. Full-Stack Development"
        error={errors.specialization?.message}
        {...register('specialization', { required: 'Specialization is required' })}
      />
      <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end' }}>
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">Create Teacher</Button>
      </div>
    </form>
  );
}
