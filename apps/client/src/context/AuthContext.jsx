import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { api, getApiError } from '../lib/api.js';
import { clearTokens, getAccessToken, setTokens } from '../lib/storage.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getAccessToken()));

  const loadMe = useCallback(async () => {
    if (!getAccessToken()) {
      setLoading(false);
      return null;
    }

    try {
      const response = await api.get('/auth/me');
      setUser(response.data.data);
      return response.data.data;
    } catch (_error) {
      clearTokens();
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  const login = useCallback(async (payload) => {
    try {
      const response = await api.post('/auth/login', payload);
      setTokens(response.data.data);
      setUser(response.data.data.user);
      toast.success('Signed in successfully');
      return response.data.data.user;
    } catch (error) {
      toast.error(getApiError(error, 'Unable to sign in'));
      throw error;
    }
  }, []);

  const register = useCallback(async (payload) => {
    try {
      const response = await api.post('/auth/register', payload);
      setTokens(response.data.data);
      setUser(response.data.data.user);
      toast.success('Account created');
      return response.data.data.user;
    } catch (error) {
      toast.error(getApiError(error, 'Unable to create account'));
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch (_error) {
      // Local cleanup is enough if the API is already unavailable.
    }
    clearTokens();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      reloadUser: loadMe
    }),
    [loadMe, loading, login, logout, register, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
