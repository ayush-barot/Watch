import axios from 'axios';

// Create a centralized, production-grade Axios instance
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Automatically attach Bearer JWT Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('aurelis_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Global Error Handling & Auth Expiration (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;
      if (status === 401) {
        // Clear session on token expiration or unauthorized access
        localStorage.removeItem('aurelis_token');
        localStorage.removeItem('aurelis_user');
        
        // Dispatch custom event for global auth context update without hard reloads
        window.dispatchEvent(new CustomEvent('aurelis:unauthorized'));
      }
    }
    return Promise.reject(error);
  }
);

// Helper methods for structured API calls
export const productService = {
  getAll: (params?: Record<string, any>) => api.get('/products', { params }),
  getBySlug: (slug: string) => api.get(`/products/${slug}`),
  create: (data: any) => api.post('/products', data),
  update: (id: string, data: any) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
};

export const orderService = {
  getAll: () => api.get('/orders'),
  getById: (id: string) => api.get(`/orders/${id}`),
  create: (data: any) => api.post('/orders', data),
  updateStatus: (id: string, status: string) => api.put(`/orders/${id}/status`, { status }),
};

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  getUsers: () => api.get('/users'),
  deleteUser: (id: string) => api.delete(`/users/${id}`),
};

export const paymentService = {
  createSession: (orderData: any) => api.post('/payments/create-session', orderData),
  verify: (paymentDetails: any) => api.post('/payments/verify', paymentDetails),
};

export const uploadService = {
  uploadFile: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/uploads', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
