import apiClient from './apiClient';

export async function login({ email, password }) {
  return apiClient.post('/auth/login', {
    email,
    password,
  });
}

export async function logout() {
  return apiClient.post('/auth/logout');
}

export async function refreshToken(refreshTokenValue) {
  return apiClient.post('/auth/refresh', {
    refreshToken: refreshTokenValue,
  });
}

export async function changePassword({
  currentPassword,
  newPassword,
}) {
  return apiClient.post('/auth/change-password', {
    currentPassword,
    newPassword,
  });
}