import { USE_MOCK, mockResponse, mockPaginatedResponse } from './mockHelpers';
import {
  mockStudentDashboard, mockMarksHistory, mockAssignments,
  mockTopics, mockNotifications, mockStudents, mockStudentMetrics,
} from './mockData';
import apiClient from './apiClient';

// ── Dashboard ──
export async function getStudentDashboard() {
  if (!USE_MOCK) return apiClient.get('/student/dashboard');
  return mockResponse(mockStudentDashboard);
}

// ── Marks History ──
export async function getMarksHistory(params = {}) {
  if (!USE_MOCK) return apiClient.get('/student/marks/history', { params });
  return mockResponse({ entries: mockMarksHistory });
}

// ── Assignments ──
export async function getAssignments() {
  if (!USE_MOCK) return apiClient.get('/student/assignments');
  return mockResponse(mockAssignments);
}

export async function getAssignmentDetail(id) {
  if (!USE_MOCK) return apiClient.get(`/student/assignments/${id}`);
  return mockResponse(mockAssignments.find(a => a.id === id) || mockAssignments[0]);
}

export async function submitAssignment(id, data) {
  if (!USE_MOCK) return apiClient.post(`/student/assignments/${id}/submit`, data);
  return mockResponse({ success: true, submittedId: id });
}

// ── Portfolio ──
export async function getPortfolio() {
  if (!USE_MOCK) return apiClient.get('/student/portfolio');
  
  // We construct the portfolio from mock data
  const user = JSON.parse(localStorage.getItem('ims_user')) || { name: 'Student' };
  
  return mockResponse({
    profile: {
      user: { name: user.name, email: user.email },
      name: user.name,
      email: user.email,
      profilePic: user.profilePic || user.avatar || null,
      enrollementNo: 'IMS-2026-042',
      githubLink: user.githubLink || user.gitHubUrl || 'https://github.com/student',
      linkedinLink: user.linkedinLink || user.linkedInUrl || 'https://linkedin.com/in/student',
      skills: user.skills || ['React', 'JavaScript', 'Node.js']
    },
    metrics: {
      totalPoints: mockStudentMetrics.overallScore,
      rank: mockStudentMetrics.rank,
      assignmentAvgScore: mockStudentMetrics.metrics.avgAssignmentScore,
      attendancePercentage: mockStudentMetrics.metrics.attendanceRate
    },
    assignments: mockAssignments.map(a => ({
      assignment: { title: a.title },
      submittedAt: a.submittedAt,
      onTimeSubmission: !a.isLate,
      reviewStatus: a.status === 'reviewed' ? 'completed' : 'pending'
    }))
  });
}

export async function downloadPortfolioPDF() {
  if (USE_MOCK) {
    const fakePdfContent = '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >>\nendobj\n4 0 obj\n<< /Length 51 >>\nstream\nBT\n/F1 24 Tf\n100 700 Td\n(Mock PDF) Tj\nET\nendstream\nendobj\nxref\n0 5\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000214 00000 n \ntrailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n314\n%%EOF';
    return new Blob([fakePdfContent], { type: 'application/pdf' });
  }

  const token = localStorage.getItem('ims_token');
  const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1';
  const { default: axios } = await import('axios');
  const response = await axios.get(`${baseURL}/student/portfolio/pdf`, {
    responseType: 'blob',
    headers: { Authorization: `Bearer ${token}` },
    timeout: 30000,
  });
  return response.data;
}

// ── Curriculum ──
export async function getCurriculum() {
  if (!USE_MOCK) return apiClient.get('/student/curriculum');
  return mockResponse(mockTopics);
}

export async function getNotifications(studentId, params = {}) {
  if (!USE_MOCK) {
    return apiClient.get('/students/notifications', {
      params: { ...params, studentId }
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
  if (!USE_MOCK) return apiClient.get('/student/profile');
  const user = JSON.parse(localStorage.getItem('ims_user')) || { name: 'Student', email: 'student@example.com' };
  return mockResponse({
    id: user.id || 'student-001',
    name: user.name,
    email: user.email,
    dateOfBirth: user.dateOfBirth || '2000-01-01',
    githubLink: user.gitHubUrl || 'https://github.com/mock-student',
    linkedinLink: user.linkedInUrl || 'https://linkedin.com/in/mock-student',
    skills: user.skills || ['React', 'JavaScript'],
    bio: user.bio || 'I am a passionate software developer.',
    profilePic: user.profilePic || null
  });
}

export async function updateStudentProfile(data) {
  if (!USE_MOCK) return apiClient.put('/student/profile', data);
  const user = JSON.parse(localStorage.getItem('ims_user')) || {};
  const updatedUser = { ...user, ...data };
  localStorage.setItem('ims_user', JSON.stringify(updatedUser));
  return mockResponse({ success: true, data: updatedUser });
}
