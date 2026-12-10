import axios from 'axios';

// Allowed origin from environment variable (strip any trailing slash)
const rawApiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const allowedOrigin = new URL(rawApiUrl).origin;

// Create Axios instance with baseURL and withCredentials for HttpOnly cookies
const api = axios.create({
  baseURL: `${allowedOrigin}/api`,
  withCredentials: true,
});

// Add request interceptor to check resolved origin before allowing request
api.interceptors.request.use(
  (config) => {
    const targetUrl =
      config.url?.startsWith('http://') || config.url?.startsWith('https://')
        ? config.url
        : `${config.baseURL || ''}${config.url?.startsWith('/') ? '' : '/'}${config.url || ''}`;

    try {
      const urlObj = new URL(targetUrl, allowedOrigin);
      if (urlObj.origin !== allowedOrigin) {
        return Promise.reject(new Error('Request to unallowed domain'));
      }
    } catch (e) {
      return Promise.reject(new Error('Request to unallowed domain'));
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
