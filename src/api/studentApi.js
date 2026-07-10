import { mockResponse, mockPaginatedResponse } from './mockHelpers';
import {
  mockStudentDashboard, mockMarksHistory, mockAssignments,
  mockTopics, mockNotifications, mockStudents, mockStudentMetrics,
} from './mockData';
import apiClient from './apiClient';

// ── Dashboard ──
export async function getStudentDashboard() {
  // Real: return apiClient.get('/student/dashboard');
  return mockResponse(mockStudentDashboard);
}

// ── Marks History ──
export async function getMarksHistory(params = {}) {
  // Real: return apiClient.get('/student/marks', { params });
  return mockPaginatedResponse(mockMarksHistory, params.page, params.limit);
}

// ── Assignments ──
export async function getAssignments() {
  // Real: return apiClient.get('/student/assignments');
  return mockResponse(mockAssignments);
}

export async function getAssignmentDetail(id) {
  // Real: return apiClient.get(`/student/assignments/${id}`);
  return mockResponse(mockAssignments.find((a) => a.id === id) || mockAssignments[0]);
}

export async function submitAssignment(id, data) {
  // Real: return apiClient.post(`/student/assignments/${id}/submit`, data);
  return mockResponse({
    ...mockAssignments.find((a) => a.id === id),
    status: 'submitted',
    submittedAt: new Date().toISOString(),
    githubUrl: data.githubUrl,
  });
}

// ── Portfolio ──
export async function getPortfolio() {
  // Real: return apiClient.get('/student/portfolio');
  return mockResponse({
    student: mockStudents[0],
    metrics: mockStudentMetrics.metrics,
    assignments: mockAssignments.filter((a) => a.status === 'reviewed'),
    curriculum: mockTopics,
  });
}

export async function downloadPortfolioPDF() {
  // Real: return apiClient.get('/student/portfolio/pdf', { responseType: 'blob' });
  return mockResponse({ message: 'Use window.print() for now' });
}

// ── Curriculum ──
export async function getCurriculum() {
  // Real: return apiClient.get('/student/curriculum');
  return mockResponse(mockTopics);
}

// ── Notifications ──
export async function getNotifications(studentId) {
  if (!USE_MOCK) {
    return apiClient.get('/students/notifications', {
      params: { studentId }
    });
  }
  return mockResponse(mockNotifications);
}

export async function markNotificationRead(id, studentId) {
  if (!USE_MOCK) {
    return apiClient.patch(`/students/notifications/${id}/read`, {}, {
      params: { studentId }
    });
  }
  return mockResponse({ success: true });
}

export async function markAllNotificationsRead(studentId) {
  if (!USE_MOCK) {
    return apiClient.patch('/students/notifications/read-all', {}, {
      params: { studentId }
    });
  }
  return mockResponse({ success: true });
}

// ── Profile ──
export async function getStudentProfile() {
  // Real: return apiClient.get('/student/profile');
  return mockResponse(mockStudents[0]);
}

export async function updateStudentProfile(data) {
  // Real: return apiClient.put('/student/profile', data);
  return mockResponse({ ...mockStudents[0], ...data });
}
