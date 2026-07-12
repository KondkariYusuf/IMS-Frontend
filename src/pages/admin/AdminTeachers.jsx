import { useState } from 'react';

import {
  useCreateTeacher,
  useTeachers,
  useUpdateTeacher,
  useUpdateTeacherStatus,
} from '../../hooks/useTeachers';

import TeacherTable from '../../components/admin/TeacherTable';
import EditTeacherModal from '../../components/admin/EditTeacherModal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Badge from '../../components/common/Badge';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function AdminTeachers() {
  const [modalOpen, setModalOpen] =
    useState(false);

  const [
    selectedTeacher,
    setSelectedTeacher,
  ] = useState(null);

  const [
    teacherForStatusChange,
    setTeacherForStatusChange,
  ] = useState(null);

  const [successMessage, setSuccessMessage] =
    useState('');

  const [pageError, setPageError] =
    useState('');

  const {
    data: teachers = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useTeachers();

  const createTeacherMutation =
    useCreateTeacher();

  const updateTeacherMutation =
    useUpdateTeacher();

  const statusMutation =
    useUpdateTeacherStatus();

  const handleAdd = () => {
    setSelectedTeacher(null);
    setSuccessMessage('');
    setPageError('');
    setModalOpen(true);
  };

  const handleEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setSuccessMessage('');
    setPageError('');
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTeacher(null);
  };

  const handleSave = async ({
    id,
    data,
    mode,
  }) => {
    setSuccessMessage('');
    setPageError('');

    try {
      if (mode === 'edit' && id) {
        await updateTeacherMutation.mutateAsync({
          id,
          data,
        });

        setSuccessMessage(
          'Teacher updated successfully.'
        );

        return;
      }

      await createTeacherMutation.mutateAsync(
        data
      );

      setSuccessMessage(
        'Teacher created successfully.'
      );
    } catch (mutationError) {
      const message =
        mutationError?.message ||
        'Unable to save teacher.';

      setPageError(message);

      throw mutationError;
    }
  };

  const handleConfirmStatusChange =
    async () => {
      if (!teacherForStatusChange) {
        return;
      }

      const teacherId =
        teacherForStatusChange.id ||
        teacherForStatusChange._id;

      const currentlyActive =
        teacherForStatusChange.profileStatus ===
        'Active';

      setSuccessMessage('');
      setPageError('');

      try {
        await statusMutation.mutateAsync({
          id: teacherId,
          active: !currentlyActive,
        });

        setSuccessMessage(
          currentlyActive
            ? `${teacherForStatusChange.name} was deactivated.`
            : `${teacherForStatusChange.name} was activated.`
        );

        setTeacherForStatusChange(null);
      } catch (mutationError) {
        setPageError(
          mutationError?.message ||
          'Unable to update teacher status.'
        );

        setTeacherForStatusChange(null);
      }
    };

  if (isLoading) {
    return <p>Loading teachers...</p>;
  }

  if (isError) {
    return (
      <Card title="Unable to Load Teachers">
        <p
          style={{
            color: 'var(--color-danger)',
            marginBottom: 'var(--space-md)',
          }}
        >
          {error?.message ||
            'Unable to fetch teachers.'}
        </p>

        <Button
          type="button"
          variant="primary"
          onClick={() => refetch()}
        >
          Retry
        </Button>
      </Card>
    );
  }

  const selectedStatusIsActive =
    teacherForStatusChange?.profileStatus ===
    'Active';

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-md)',
        }}
      >
        {successMessage && (
          <Badge variant="success">
            {successMessage}
          </Badge>
        )}

        {pageError && (
          <div
            role="alert"
            style={{
              padding: 'var(--space-sm)',
              border:
                '2px solid var(--color-danger)',
              color: 'var(--color-danger)',
              fontWeight: 'var(--font-bold)',
            }}
          >
            {pageError}
          </div>
        )}

        <TeacherTable
          teachers={teachers}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onStatusChange={
            setTeacherForStatusChange
          }
          statusUpdatingId={
            statusMutation.isPending
              ? teacherForStatusChange?.id ||
              teacherForStatusChange?._id
              : null
          }
        />
      </div>

      <EditTeacherModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        teacher={selectedTeacher}
        onSave={handleSave}
      />

      <ConfirmDialog
        isOpen={Boolean(
          teacherForStatusChange
        )}
        title={
          selectedStatusIsActive
            ? 'Deactivate Teacher'
            : 'Activate Teacher'
        }
        message={
          teacherForStatusChange
            ? `${selectedStatusIsActive
              ? 'Deactivate'
              : 'Activate'
            } "${teacherForStatusChange.name}"?`
            : ''
        }
        confirmLabel={
          selectedStatusIsActive
            ? 'Deactivate'
            : 'Activate'
        }
        variant={
          selectedStatusIsActive
            ? 'danger'
            : 'primary'
        }
        onConfirm={
          handleConfirmStatusChange
        }
        onCancel={() =>
          setTeacherForStatusChange(null)
        }
      />
    </>
  );
}