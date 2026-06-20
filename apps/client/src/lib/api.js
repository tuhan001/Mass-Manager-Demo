import axios from 'axios';
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from './storage.js';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 20_000
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original?._retry && !original?.url?.includes('/auth/login')) {
      original._retry = true;
      refreshPromise =
        refreshPromise ||
        api
          .post('/auth/refresh', { refreshToken: getRefreshToken() })
          .then((response) => {
            setTokens(response.data.data);
            return response.data.data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });

      try {
        const token = await refreshPromise;
        original.headers.Authorization = `Bearer ${token}`;
        return api(original);
      } catch (_refreshError) {
        clearTokens();
      }
    }

    return Promise.reject(error);
  }
);

export function getApiError(error, fallback = 'Something went wrong') {
  return error?.response?.data?.message || error?.message || fallback;
}
