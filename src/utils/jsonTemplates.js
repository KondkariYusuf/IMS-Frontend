/**
 * Shared configurations for CSV and JSON templates used across various upload screens.
 */
export const TEMPLATE_CONFIGS = {
  // CSV templates (for Admin module)
  students: {
    format: 'csv',
    filename: 'students-template.csv',
    headers: ['name', 'email', 'batchId'],
    sampleData: [
      ['John Doe', 'john.doe@example.com', 'batch-001'],
    ],
  },
  attendance: {
    format: 'csv',
    filename: 'attendance-template.csv',
    headers: ['student_email', 'first_half', 'second_half'],
    sampleData: [
      ['john.doe@example.com', 'true', 'true'],
      ['jane.smith@example.com', 'true', 'false'],
    ],
  },
  // JSON templates (for Teacher module)
  teacherAttendance: {
    format: 'json',
    filename: 'attendance-template.json',
    data: [
      {
        student_email: 'student@ims.dev',
        first_half: true,
        second_half: false,
      },
    ],
  },
  quiz: {
    format: 'json',
    filename: 'quiz-template.json',
    data: [
      {
        student_email: 'student@ims.dev',
        score: 4.5,
      },
    ],
  },
};

/**
 * Escapes values containing commas, double quotes, or newlines in compliance with RFC 4180.
 * @param {*} value The value to escape
 * @returns {string} The escaped CSV field
 */
export function escapeCSVValue(value) {
  const stringValue =
    value === null || value === undefined
      ? ''
      : String(value);

  if (
    stringValue.includes(',') ||
    stringValue.includes('"') ||
    stringValue.includes('\n') ||
    stringValue.includes('\r')
  ) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

/**
 * Dynamically generates a CSV string from headers and sample data, and triggers
 * a client-side download.
 * @param {Object} config The template configuration object
 */
export function generateAndDownloadCSV(config) {
  if (!config || !config.headers) return;

  const rows = [config.headers];
  if (config.sampleData && config.sampleData.length > 0) {
    rows.push(...config.sampleData);
  }

  const csvContent = rows
    .map((row) => row.map(escapeCSVValue).join(','))
    .join('\n');

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = config.filename || 'template.csv';

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}

/**
 * Dynamically generates a formatted JSON string from configurations and triggers
 * a client-side download.
 * @param {Object} config The template configuration object
 */
export function generateAndDownloadJSON(config) {
  if (!config || !config.data) return;

  const jsonString = JSON.stringify(config.data, null, 2);
  const blob = new Blob([jsonString], {
    type: 'application/json;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = config.filename || 'template.json';

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}
