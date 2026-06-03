import { useState, useCallback } from 'react';
import { useAuthStore } from '../context/store';
import { authService } from '../services';
import { setAuthToken, saveUser } from '../utils/auth';
import toast from 'react-hot-toast';

const getAuthErrorMessage = (err: any) => {
  const responseData = err?.response?.data;
  if (responseData?.message) return responseData.message;
  if (Array.isArray(responseData?.errors) && responseData.errors.length > 0) {
    return responseData.errors.map((error: any) => error.message).join(', ');
  }
  if (responseData?.error) return responseData.error;
  if (err?.message) {
    if (err.message === 'Network Error') {
      return 'Network Error. Please make sure the backend is running on http://localhost:5000 and refresh the page.';
    }
    return err.message;
  }
  return 'An error occurred. Please try again.';
};

export const useAuth = () => {
  const { user, token, isLoading, setUser, setToken, setLoading, setError } = useAuthStore();
  const [error, setLocalError] = useState<string | null>(null);

  const register = useCallback(
    async (data: { name: string; email: string; password: string; confirmPassword: string }) => {
      setLoading(true);
      setLocalError(null);
      try {
        const response = await authService.register(data);
        setAuthToken(response.token);
        setToken(response.token);
        setUser(response.user);
        saveUser(response.user);
        toast.success('Registration successful!');
        return response.user;
      } catch (err: any) {
        const errorMsg = getAuthErrorMessage(err) || 'Registration failed';
        setLocalError(errorMsg);
        setError(errorMsg);
        toast.error(errorMsg);
        throw new Error(errorMsg);
      } finally {
        setLoading(false);
      }
    },
    [setUser, setToken, setLoading, setError]
  );

  const login = useCallback(
    async (data: { email: string; password: string }) => {
      setLoading(true);
      setLocalError(null);
      try {
        const response = await authService.login(data);
        setAuthToken(response.token);
        setToken(response.token);
        setUser(response.user);
        saveUser(response.user);
        toast.success('Logged in successfully!');
        return response.user;
      } catch (err: any) {
        const errorMsg = getAuthErrorMessage(err) || 'Login failed';
        setLocalError(errorMsg);
        setError(errorMsg);
        toast.error(errorMsg);
        throw new Error(errorMsg);
      } finally {
        setLoading(false);
      }
    },
    [setUser, setToken, setLoading, setError]
  );

  const logout = useCallback(async () => {
    useAuthStore.setState({ user: null, token: null });
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully!');
  }, []);

  return {
    user,
    token,
    isLoading,
    error: error || null,
    register,
    login,
    logout,
    isAuthenticated: !!token,
  };
};
