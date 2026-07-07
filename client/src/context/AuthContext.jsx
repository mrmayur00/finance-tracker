import { createContext, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { authApi } from '../api/authApi';

const AuthContext = createContext(null);

const storedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('fintrack_user'));
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(storedUser);
  const [token, setToken] = useState(localStorage.getItem('fintrack_token'));
  const [loading, setLoading] = useState(false);

  const persistSession = (session) => {
    localStorage.setItem('fintrack_token', session.token);
    localStorage.setItem('fintrack_user', JSON.stringify(session.user));
    setToken(session.token);
    setUser(session.user);
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const response = await authApi.login(payload);
      persistSession(response.data);
      toast.success('Welcome back.');
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const response = await authApi.register(payload);
      persistSession(response.data);
      toast.success('Account created.');
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('fintrack_token');
    localStorage.removeItem('fintrack_user');
    setToken(null);
    setUser(null);
    toast.success('Logged out.');
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      loading,
      login,
      register,
      logout
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
};
