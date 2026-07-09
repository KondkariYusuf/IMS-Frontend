import { useState, useRef, useCallback } from 'react';
import { Upload, X, File } from 'lucide-react';
import styles from './FileUpload.module.css';

export default function FileUpload({
  label,
  accept = '*',
  onFileSelect,
  maxSizeMB = 10,
  className = '',
}) {
  const [file, setFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleFile = useCallback(
    (selectedFile) => {
      if (!selectedFile) return;
      if (selectedFile.size > maxSizeMB * 1024 * 1024) {
        alert(`File size must be under ${maxSizeMB}MB`);
        return;
      }
      setFile(selectedFile);
      onFileSelect?.(selectedFile);
    },
    [maxSizeMB, onFileSelect],
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragActive(false);
      const droppedFile = e.dataTransfer.files?.[0];
      handleFile(droppedFile);
    },
    [handleFile],
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = () => {
    setIsDragActive(false);
  };

  const handleChange = (e) => {
    handleFile(e.target.files?.[0]);
  };

  const removeFile = () => {
    setFile(null);
    onFileSelect?.(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className={className}>
      {label && <div className={styles.label}>{label}</div>}
      <div
        className={`${styles.dropzone} ${isDragActive ? styles.dropzoneActive : ''}`}
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        <Upload size={24} className={styles.dropzoneIcon} />
        <span className={styles.dropzoneText}>
          {isDragActive ? 'Drop file here' : 'Click or drag file to upload'}
        </span>
        <span className={styles.dropzoneAccept}>
          Max {maxSizeMB}MB
        </span>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className={styles.hiddenInput}
        />
      </div>
      {file && (
        <div className={styles.filePreview}>
          <File size={16} />
          <span className={styles.fileName}>{file.name}</span>
          <span className={styles.fileSize}>{formatSize(file.size)}</span>
          <button className={styles.removeFile} onClick={removeFile} type="button">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
