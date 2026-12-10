import axios from 'axios';

// Allowed origin from environment variable (fallback to localhost for dev)
const allowedOrigin = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create Axios instance with baseURL and withCredentials for HttpOnly cookies
const api = axios.create({
  baseURL: `${allowedOrigin}/api`,
  withCredentials: true,
});

// 4 & 5. Add request interceptor to check resolved origin before allowing request
api.interceptors.request.use(
  (config) => {
    // Resolve target URL
    const targetUrl = config.url?.startsWith('http://') || config.url?.startsWith('https://')
      ? config.url
      : `${config.baseURL || ''}${config.url?.startsWith('/') ? '' : '/'}${config.url || ''}`;

    try {
      const urlObj = new URL(targetUrl, allowedOrigin);
      // 6 & 7. Verify origin matches allowedOrigin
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

// 8. Export the configured Axios instance
export default api;
