import axios from 'axios';

// 2 & 6. Allowed origin: http://localhost:5000
const allowedOrigin = 'http://localhost:5000';

// 3. Create Axios instance with baseURL and withCredentials for HttpOnly cookies
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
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
