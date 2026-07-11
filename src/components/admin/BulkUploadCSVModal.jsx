import { useState } from 'react';
import { CheckCircle, Download } from 'lucide-react';

import Modal from '../common/Modal';
import FileUpload from '../common/FileUpload';
import Button from '../common/Button';
import Badge from '../common/Badge';

import { CSV_ACCEPT } from '../../utils/constants';
import { downloadCSVTemplate } from '../../utils/downloadTemplate';

const STUDENT_TEMPLATE_HEADERS = [
  'name',
  'email',
  'mobileNo',
  'enrollementNo',
  'dob',
  'gender',
  'instituteName',
  'batchId',
];

const STUDENT_TEMPLATE_ROWS = [
  {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    mobileNo: '9876543210',
    enrollementNo: 'IMS2026001',
    dob: '2005-08-14',
    gender: 'Male',
    instituteName: 'Example Institute of Technology',
    batchId: 'batch-001',
  },
];

export default function BulkUploadCSVModal({
  isOpen,
  onClose,
  onUpload,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [templateMessage, setTemplateMessage] = useState('');

  const handleFile = (file) => {
    setSelectedFile(file || null);
  };

  const handleDownloadTemplate = () => {
    downloadCSVTemplate({
      filename: 'template_students.csv',
      headers: STUDENT_TEMPLATE_HEADERS,
      exampleRows: STUDENT_TEMPLATE_ROWS,
    });

    setTemplateMessage('Student template downloaded successfully.');
  };

  const handleUpload = () => {
    if (!selectedFile) {
      return;
    }

    onUpload?.(selectedFile);
  };

  const handleClose = () => {
    setSelectedFile(null);
    setTemplateMessage('');
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Bulk Upload Students"
      size="md"
      footer={
        <>
          <Button
            type="button"
            variant="ghost"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="primary"
            disabled={!selectedFile}
            onClick={handleUpload}
          >
            Upload & Process
          </Button>
        </>
      }
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-md)',
        }}
      >
        <p
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.6,
          }}
        >
          Upload a CSV containing student records. Download the template first
          to confirm the required column names and value format.
        </p>

        <div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleDownloadTemplate}
          >
            <Download size={16} />
            Download Student Template
          </Button>
        </div>

        {templateMessage && (
          <Badge variant="success">
            <CheckCircle size={14} />
            {templateMessage}
          </Badge>
        )}

        <div
          style={{
            padding: 'var(--space-sm) var(--space-md)',
            border: '2px solid var(--border-color)',
            backgroundColor: 'var(--color-bg)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.6,
          }}
        >
          Required columns:
          <br />
          <strong>
            name, email, mobileNo, enrollementNo, dob, gender,
            instituteName, batchId
          </strong>
        </div>

        <FileUpload
          label="Student CSV File"
          accept={CSV_ACCEPT}
          onFileSelect={handleFile}
        />

        {selectedFile && (
          <Badge variant="success">
            Selected: {selectedFile.name}
          </Badge>
        )}
      </div>
    </Modal>
  );
}