import axios, { AxiosInstance, AxiosError } from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';
const FALLBACK_API_BASE_URL = import.meta.env.VITE_API_FALLBACK || 'http://localhost:3001';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use(
  (config) => {
    try {
      (config.headers as any)['X-Request-ID'] = (crypto as any).randomUUID();
    } catch (e) {}
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // If backend returned a 404, attempt one retry against the fallback base URL
    const resp = error.response;
    const cfg: any = (error.config as any) || {};

    if (resp && resp.status === 404 && cfg && !cfg.__retried && FALLBACK_API_BASE_URL && FALLBACK_API_BASE_URL !== API_BASE_URL) {
      cfg.__retried = true;
      cfg.baseURL = FALLBACK_API_BASE_URL;
      return axios.request(cfg);
    }

    if (resp) {
      const status = resp.status;
      const message = (resp.data as any)?.error || 'An error occurred';
      if (status === 404) toast.error(`Not found: ${message}`);
      else if (status === 500) toast.error('Server error. Please try again later.');
      else toast.error(message);
    } else if (error.request) {
      toast.error('Network error. Check your connection.');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
