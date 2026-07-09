import { mockResponse, mockPaginatedResponse } from './mockHelpers';
import {
  mockTeachers, mockStudents, mockBatches, mockMarkOverrides,
  mockAuditLog, mockAdminDashboardStats, mockRecruiterLinks,
} from './mockData';
// import apiClient from './apiClient';

// ── Teachers ──
export async function getTeachers(params = {}) {
  // Real: return apiClient.get('/admin/teachers', { params });
  return mockPaginatedResponse(mockTeachers, params.page, params.limit);
}

export async function getTeacher(id) {
  return mockResponse(mockTeachers.find((t) => t.id === id));
}

export async function createTeacher(data) {
  // Real: return apiClient.post('/admin/teachers', data);
  return mockResponse({ id: 'teacher-new-' + Date.now(), ...data, batchCount: 0, createdAt: new Date().toISOString() });
}

export async function updateTeacher(id, data) {
  // Real: return apiClient.put(`/admin/teachers/${id}`, data);
  return mockResponse({ ...mockTeachers.find((t) => t.id === id), ...data });
}

export async function deleteTeacher(id) {
  // Real: return apiClient.delete(`/admin/teachers/${id}`);
  return mockResponse({ success: true });
}

// ── Students ──
export async function getStudents(params = {}) {
  // Real: return apiClient.get('/admin/students', { params });
  return mockPaginatedResponse(mockStudents, params.page, params.limit);
}

export async function createStudent(data) {
  // Real: return apiClient.post('/admin/students', data);
  return mockResponse({ id: 'student-new-' + Date.now(), ...data, rank: null, totalMarks: 30, status: 'active', joinedAt: new Date().toISOString() });
}

export async function bulkUploadStudents(formData) {
  // Real: return apiClient.post('/admin/students/bulk', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return mockResponse({ imported: 5, errors: [{ row: 3, message: 'Duplicate email: existing@ims.dev' }] });
}

// ── Batches ──
export async function getBatches(params = {}) {
  // Real: return apiClient.get('/admin/batches', { params });
  return mockPaginatedResponse(mockBatches, params.page, params.limit);
}

export async function getBatch(id) {
  return mockResponse(mockBatches.find((b) => b.id === id));
}

export async function createBatch(data) {
  // Real: return apiClient.post('/admin/batches', data);
  return mockResponse({ id: 'batch-new-' + Date.now(), ...data, studentCount: 0, lectureCount: 0, status: 'active', createdAt: new Date().toISOString() });
}

export async function updateBatch(id, data) {
  // Real: return apiClient.put(`/admin/batches/${id}`, data);
  return mockResponse({ ...mockBatches.find((b) => b.id === id), ...data });
}

export async function getBatchConfig(batchId) {
  // Real: return apiClient.get(`/admin/batches/${batchId}/config`);
  const batch = mockBatches.find((b) => b.id === batchId) || mockBatches[0];
  return mockResponse(batch.config);
}

export async function updateBatchConfig(batchId, config) {
  // Real: return apiClient.put(`/admin/batches/${batchId}/config`, config);
  return mockResponse(config);
}

// ── Mark Overrides ──
export async function getMarkOverrides(params = {}) {
  // Real: return apiClient.get('/admin/mark-overrides', { params });
  return mockPaginatedResponse(mockMarkOverrides, params.page, params.limit);
}

export async function createMarkOverride(data) {
  // Real: return apiClient.post('/admin/mark-overrides', data);
  return mockResponse({ id: 'override-new-' + Date.now(), ...data, adminName: 'Sarah Chen', createdAt: new Date().toISOString() });
}

// ── Audit Log ──
export async function getAuditLog(params = {}) {
  // Real: return apiClient.get('/admin/audit-log', { params });
  return mockPaginatedResponse(mockAuditLog, params.page, params.limit);
}

export async function exportAuditLog(params = {}) {
  // Real: return apiClient.get('/admin/audit-log/export', { params, responseType: 'blob' });
  return mockResponse({ url: '#mock-csv-download', filename: 'audit-log-export.csv' });
}

// ── Dashboard ──
export async function getDashboardStats() {
  // Real: return apiClient.get('/admin/dashboard');
  return mockResponse(mockAdminDashboardStats);
}

// ── Recruiter Links ──
export async function getRecruiterLinks() {
  // Real: return apiClient.get('/admin/recruiter-links');
  return mockResponse(mockRecruiterLinks);
}

export async function generateRecruiterLink(batchId) {
  // Real: return apiClient.post('/admin/recruiter-links', { batchId });
  return mockResponse({ id: 'rec-link-new', batchId, uuid: 'rec-uuid-' + Date.now(), active: true, createdAt: new Date().toISOString(), accessCount: 0 });
}

export async function revokeRecruiterLink(linkId) {
  // Real: return apiClient.delete(`/admin/recruiter-links/${linkId}`);
  return mockResponse({ success: true });
}

// ── Recalculation ──
export async function triggerRecalculation(batchId) {
  // Real: return apiClient.post(`/admin/batches/${batchId}/recalculate`);
  return mockResponse({ success: true, message: 'Recalculation triggered for all students in the batch.' });
}
