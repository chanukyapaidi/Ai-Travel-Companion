import api from './api';

export const setAuthToken = (token: string) => {
  if (token) {
    localStorage.setItem('token', token);
    try {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } catch (e) {
      // ignore if api is not available
    }
  } else {
    localStorage.removeItem('token');
    try {
      delete api.defaults.headers.common.Authorization;
    } catch (e) {
      // ignore
    }
  }
};

export const getAuthToken = () => {
  return localStorage.getItem('token');
};

export const removeAuthToken = () => {
  localStorage.removeItem('token');
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export const saveUser = (user: any) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
  localStorage.removeItem('user');
};

export const logout = () => {
  removeAuthToken();
  removeUser();
};
