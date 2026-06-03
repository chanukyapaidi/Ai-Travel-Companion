import axios, { AxiosInstance, AxiosError } from 'axios';

const rawApiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
const normalizedApiUrl = rawApiUrl?.replace(/\/+$/, '');
const baseURL = normalizedApiUrl?.length ? `${normalizedApiUrl}/api` : '/api';

console.log('[API] baseURL=', baseURL, 'VITE_API_URL=', rawApiUrl, 'normalizedApiUrl=', normalizedApiUrl);

const api: AxiosInstance = axios.create({
  baseURL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('[API] request', {
      method: config.method,
      baseURL: config.baseURL,
      url: config.url,
      data: config.data,
      headers: config.headers,
    });
    return config;
  },
  (error) => {
    console.error('[API] request error', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('[API] response', response.status, response.config.url);
    return response;
  },
  (error: AxiosError) => {
    console.error('[API] response error', {
      message: error.message,
      response: error.response?.data || null,
      status: error.response?.status || null,
      request: error.request ? 'REQUEST_SENT' : 'NO_REQUEST',
      config: error.config,
    });

    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
