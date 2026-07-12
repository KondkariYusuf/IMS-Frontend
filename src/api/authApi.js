import { USE_MOCK, mockResponse } from './mockHelpers';
import apiClient from './apiClient';

export async function login({ email, password }) {
  if (!USE_MOCK) {
    return apiClient.post('/auth/login', { email, password });
  }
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
  if (!USE_MOCK) {
    return apiClient.post('/auth/logout');
  }
  return mockResponse({ success: true });
}

export async function refreshToken(refreshTokenValue) {
  if (!USE_MOCK) {
    return apiClient.post('/auth/refresh', {
      refreshToken: refreshTokenValue,
    });
  }
  return mockResponse({
    token: 'mock-jwt-refreshed-' + Date.now(),
  });
}

export async function changePassword({
  currentPassword,
  newPassword,
}) {
  if (!USE_MOCK) {
    return apiClient.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  }
  return mockResponse({ success: true });
}