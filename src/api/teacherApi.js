import { mockResponse, mockPaginatedResponse } from './mockHelpers';
import {
  mockTeachers, mockBatches, mockTopics, mockLectures,
  mockAttendance, mockQuizResults,
} from './mockData';
// import apiClient from './apiClient';

// ── Profile ──
export async function getTeacherProfile() {
  // Real: return apiClient.get('/teacher/profile');
  return mockResponse(mockTeachers[0]);
}

export async function updateTeacherProfile(data) {
  // Real: return apiClient.put('/teacher/profile', data);
  return mockResponse({ ...mockTeachers[0], ...data });
}

// ── Batches ──
export async function getTeacherBatches() {
  // Real: return apiClient.get('/teacher/batches');
  return mockResponse(mockBatches.filter((b) => b.teacherId === 'teacher-001'));
}

// ── Topics ──
export async function getTopics(batchId) {
  // Real: return apiClient.get(`/teacher/batches/${batchId}/topics`);
  return mockResponse(mockTopics.filter((t) => t.batchId === batchId));
}

export async function createTopic(batchId, data) {
  // Real: return apiClient.post(`/teacher/batches/${batchId}/topics`, data);
  return mockResponse({ id: 'topic-new-' + Date.now(), batchId, ...data, order: mockTopics.length + 1, lectureCount: 0, notesCount: 0, completed: false });
}

export async function updateTopic(batchId, topicId, data) {
  // Real: return apiClient.put(`/teacher/batches/${batchId}/topics/${topicId}`, data);
  return mockResponse({ ...mockTopics.find((t) => t.id === topicId), ...data });
}

export async function deleteTopic(batchId, topicId) {
  // Real: return apiClient.delete(`/teacher/batches/${batchId}/topics/${topicId}`);
  return mockResponse({ success: true });
}

export async function reorderTopics(batchId, orderedIds) {
  // Real: return apiClient.put(`/teacher/batches/${batchId}/topics/reorder`, { orderedIds });
  return mockResponse({ success: true });
}

export async function uploadTopicNotes(batchId, topicId, formData) {
  // Real: return apiClient.post(`/teacher/batches/${batchId}/topics/${topicId}/notes`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return mockResponse({ id: 'note-new', filename: 'lecture-notes.pdf', uploadedAt: new Date().toISOString() });
}

// ── Lectures ──
export async function getLectures(batchId) {
  // Real: return apiClient.get(`/teacher/batches/${batchId}/lectures`);
  return mockResponse(mockLectures.filter((l) => l.batchId === batchId));
}

export async function createLecture(batchId, data) {
  // Real: return apiClient.post(`/teacher/batches/${batchId}/lectures`, data);
  return mockResponse({ id: 'lec-new-' + Date.now(), batchId, ...data, status: 'scheduled', attendanceCount: null, avgQuizScore: null, avgAssignmentScore: null });
}

export async function updateLecture(batchId, lectureId, data) {
  // Real: return apiClient.put(`/teacher/batches/${batchId}/lectures/${lectureId}`, data);
  return mockResponse({ ...mockLectures.find((l) => l.id === lectureId), ...data });
}

export async function updateLectureStatus(batchId, lectureId, status) {
  // Real: return apiClient.patch(`/teacher/batches/${batchId}/lectures/${lectureId}/status`, { status });
  return mockResponse({ ...mockLectures.find((l) => l.id === lectureId), status });
}

// ── Attendance & Quiz CSV Upload ──
export async function uploadAttendanceCSV(batchId, lectureId, formData) {
  // Real: return apiClient.post(`/teacher/batches/${batchId}/lectures/${lectureId}/attendance`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return mockResponse({
    processed: 6,
    results: mockAttendance,
    errors: [],
  });
}

export async function uploadQuizCSV(batchId, lectureId, formData) {
  // Real: return apiClient.post(`/teacher/batches/${batchId}/lectures/${lectureId}/quiz`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return mockResponse({
    processed: 5,
    results: mockQuizResults,
    errors: [],
  });
}

// ── Summaries ──
export async function getBatchSummary(batchId) {
  // Real: return apiClient.get(`/teacher/batches/${batchId}/summary`);
  const batch = mockBatches.find((b) => b.id === batchId) || mockBatches[0];
  return mockResponse({
    batchName: batch.name,
    totalStudents: batch.studentCount,
    totalLectures: batch.lectureCount,
    avgAttendance: 91.5,
    avgQuizScore: 78.9,
    avgAssignmentScore: 79.0,
    completedTopics: 2,
    totalTopics: 6,
  });
}

export async function getLectureSummary(batchId, lectureId) {
  // Real: return apiClient.get(`/teacher/batches/${batchId}/lectures/${lectureId}/summary`);
  const lecture = mockLectures.find((l) => l.id === lectureId) || mockLectures[0];
  return mockResponse({
    lectureTitle: lecture.title,
    attendanceCount: lecture.attendanceCount || 0,
    totalStudents: 6,
    avgQuizScore: lecture.avgQuizScore || 0,
    avgAssignmentScore: lecture.avgAssignmentScore || 0,
  });
}
