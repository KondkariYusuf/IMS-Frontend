import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { ROLES } from '../utils/constants';

const AuthContext = createContext(null);

// Mock users for development — switch between them to demo all 4 role UIs
const MOCK_USERS = {
  [ROLES.ADMIN]: {
    id: 'admin-001',
    name: 'Sarah Chen',
    email: 'sarah.chen@ims.dev',
    role: ROLES.ADMIN,
    avatar: null,
  },
  [ROLES.TEACHER]: {
    id: 'teacher-001',
    name: 'Marcus Johnson',
    email: 'marcus.j@ims.dev',
    role: ROLES.TEACHER,
    avatar: null,
  },
  [ROLES.STUDENT]: {
    id: 'student-001',
    name: 'Anika Patel',
    email: 'anika.p@ims.dev',
    role: ROLES.STUDENT,
    batchId: 'batch-001',
    avatar: null,
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(MOCK_USERS[ROLES.ADMIN]);
  const [token, setToken] = useState('mock-jwt-token');

  const login = useCallback(async (email, password) => {
    // In production: const { data } = await authApi.login({ email, password });
    // For now, determine role from email domain prefix for demo purposes
    await new Promise((r) => setTimeout(r, 400));
    const role = email.includes('teacher')
      ? ROLES.TEACHER
      : email.includes('student')
        ? ROLES.STUDENT
        : ROLES.ADMIN;
    const mockUser = MOCK_USERS[role];
    setUser(mockUser);
    setToken('mock-jwt-token');
    localStorage.setItem('ims_token', 'mock-jwt-token');
    return mockUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ims_token');
  }, []);

  const switchRole = useCallback(
    (role) => {
      if (MOCK_USERS[role]) {
        setUser(MOCK_USERS[role]);
      }
    },
    [],
  );

  const isAuthenticated = !!user && !!token;
  const role = user?.role || null;

  const value = useMemo(
    () => ({
      user,
      token,
      role,
      isAuthenticated,
      login,
      logout,
      switchRole,
    }),
    [user, token, role, isAuthenticated, login, logout, switchRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
