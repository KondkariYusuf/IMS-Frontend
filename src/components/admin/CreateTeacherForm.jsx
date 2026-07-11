import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import Input from '../common/Input';
import Button from '../common/Button';

export default function CreateTeacherForm({
  onSubmit,
  onCancel,
  defaultValues = null,
}) {
  const isEditing = Boolean(defaultValues);

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues: defaultValues || {
      name: '',
      email: '',
      phone: '',
      specialization: '',
    },
  });

  useEffect(() => {
    reset(
      defaultValues || {
        name: '',
        email: '',
        phone: '',
        specialization: '',
      }
    );
  }, [defaultValues, reset]);

  const handleFormSubmit = async (formData) => {
    await onSubmit?.({
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone?.trim() || '',
      specialization: formData.specialization.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-md)',
      }}
    >
      {!isEditing && (
        <div
          style={{
            padding: 'var(--space-sm) var(--space-md)',
            border: '2px solid var(--border-color)',
            backgroundColor: 'var(--color-bg)',
            color: 'var(--color-text-secondary)',
            fontSize: 'var(--text-sm)',
            lineHeight: 1.5,
          }}
        >
          No password is required. The system will generate a temporary
          password and email the login credentials to the teacher.
        </div>
      )}

      <Input
        label="Full Name"
        name="name"
        required
        placeholder="e.g. John Smith"
        error={errors.name?.message}
        {...register('name', {
          required: 'Name is required',
          minLength: {
            value: 2,
            message: 'Name must contain at least 2 characters',
          },
        })}
      />

      <Input
        label="Email"
        name="email"
        type="email"
        required
        placeholder="john.smith@ims.dev"
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Enter a valid email address',
          },
        })}
      />

      <Input
        label="Phone"
        name="phone"
        type="tel"
        placeholder="+91 98765 43210"
        error={errors.phone?.message}
        {...register('phone')}
      />

      <Input
        label="Specialization"
        name="specialization"
        required
        placeholder="e.g. Full-Stack Development"
        error={errors.specialization?.message}
        {...register('specialization', {
          required: 'Specialization is required',
        })}
      />

      <div
        style={{
          display: 'flex',
          gap: 'var(--space-sm)',
          justifyContent: 'flex-end',
        }}
      >
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Saving...'
            : isEditing
              ? 'Update Teacher'
              : 'Create Teacher'}
        </Button>
      </div>
    </form>
  );
}