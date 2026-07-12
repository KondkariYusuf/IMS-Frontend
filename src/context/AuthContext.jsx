import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import * as authApi from '../api/authApi';

const AuthContext = createContext(null);

function readStoredUser() {
  const storedUser = localStorage.getItem('ims_user');

  if (!storedUser) {
    return null;
  }

  try {
    const parsedUser = JSON.parse(storedUser);

    return {
      ...parsedUser,
      role:
        parsedUser.role?.toLowerCase() === 'instructor'
          ? 'teacher'
          : parsedUser.role?.toLowerCase(),
    };
  } catch {
    localStorage.removeItem('ims_user');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(
    () => localStorage.getItem('ims_token') || null
  );

  const login = useCallback(async (email, password) => {
    const result = await authApi.login({
      email,
      password,
    });

    const accessToken = result?.accessToken;
    const refreshToken = result?.refreshToken;
    const serverUser = result?.user;

    const loggedInUser = serverUser
      ? {
        ...serverUser,
        role:
          serverUser.role?.toLowerCase() === 'instructor'
            ? 'teacher'
            : serverUser.role?.toLowerCase(),
      }
      : null;

    if (!accessToken || !loggedInUser) {
      throw new Error('Invalid login response from server.');
    }

    localStorage.setItem('ims_token', accessToken);
    localStorage.setItem(
      'ims_refresh_token',
      refreshToken || ''
    );
    localStorage.setItem(
      'ims_user',
      JSON.stringify(loggedInUser)
    );

    setToken(accessToken);
    setUser(loggedInUser);

    return loggedInUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      if (token) {
        await authApi.logout();
      }
    } catch (error) {
      console.error('Logout request failed:', error);
    } finally {
      localStorage.removeItem('ims_token');
      localStorage.removeItem('ims_refresh_token');
      localStorage.removeItem('ims_user');

      setToken(null);
      setUser(null);
    }
  }, [token]);

  const switchRole = useCallback(() => {
    console.warn(
      'Role switching is disabled while using real authentication.'
    );
  }, []);

  const isAuthenticated = Boolean(user && token);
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
    [
      user,
      token,
      role,
      isAuthenticated,
      login,
      logout,
      switchRole,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuthContext must be used within an AuthProvider'
    );
  }

  return context;
}

export default AuthContext;