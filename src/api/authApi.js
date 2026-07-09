import { mockResponse } from './mockHelpers';
// import apiClient from './apiClient';  // Uncomment when wiring to real backend

export async function login({ email, password }) {
  // Real: return apiClient.post('/auth/login', { email, password });
  return mockResponse({
    token: 'mock-jwt-token-' + Date.now(),
    user: {
      id: 'user-001',
      name: 'Sarah Chen',
      email,
      role: email.includes('teacher') ? 'teacher' : email.includes('student') ? 'student' : 'admin',
    },
  });
}

export async function logout() {
  // Real: return apiClient.post('/auth/logout');
  return mockResponse({ success: true });
}

export async function refreshToken() {
  // Real: return apiClient.post('/auth/refresh');
  return mockResponse({
    token: 'mock-jwt-refreshed-' + Date.now(),
  });
}
