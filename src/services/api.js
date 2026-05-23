import axios from 'axios';

// Use empty string for proxy or full URL if backend has CORS enabled
const API_BASE_URL = '';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/api/v1/auth/refresh`, {
            refresh_token: refreshToken,
          });

          const { access_token, refresh_token } = response.data;
          localStorage.setItem('access_token', access_token);
          localStorage.setItem('refresh_token', refresh_token);

          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (email, password) =>
    axios.post(`${API_BASE_URL}/api/v1/auth/register`, { email, password }),

  login: async (email, password) => {
    const response = await axios.post(`${API_BASE_URL}/api/v1/auth/login`, {
      email,
      password,
    });
    const { access_token, refresh_token } = response.data;
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('refresh_token', refresh_token);
    return response.data;
  },

  logout: async () => {
    const refreshToken = localStorage.getItem('refresh_token');
    if (refreshToken) {
      try {
        await axios.post(`${API_BASE_URL}/api/v1/auth/logout`, {
          refresh_token: refreshToken,
        });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  validateToken: () => api.post('/api/v1/auth/validate'),
};

// CV API
export const cvAPI = {
  uploadCV: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/api/v1/cv/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  getCVStatus: (cvId) => api.get(`/api/v1/cv/status/${cvId}`),

  getCVAnalysis: (cvId) => api.get(`/api/v1/cv/analysis/${cvId}`),

  getCVDetails: (cvId) => api.get(`/api/v1/cv/${cvId}`),

  getCVHistory: (page = 1, pageSize = 10) =>
    api.get('/api/v1/cv/', {
      params: { page, page_size: pageSize },
    }),

  deleteCV: (cvId) => api.delete(`/api/v1/cv/${cvId}`),
};

export default api;

// Made with Bob
