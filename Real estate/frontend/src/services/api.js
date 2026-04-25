import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Attach JWT if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);
export const getMe = () => api.get('/auth/me');
export const forgotPassword = (email) => api.post('/auth/forgot-password', { email });
export const resetPassword = (token, password) => api.post(`/auth/reset-password/${token}`, { password });

// Properties
export const getProperties = (params) => api.get('/properties', { params });
export const getFeatured = () => api.get('/properties/featured');
export const getProperty = (id) => api.get(`/properties/${id}`);
export const createProperty = (data) => api.post('/properties', data);
export const updateProperty = (id, data) => api.put(`/properties/${id}`, data);
export const deleteProperty = (id) => api.delete(`/properties/${id}`);
export const getMyListings = () => api.get('/properties/user/mine');

// Favorites
export const getFavorites = () => api.get('/favorites');
export const toggleFavorite = (id) => api.post(`/favorites/${id}`);

// Inquiries
export const sendInquiry = (data) => api.post('/inquiries', data);
export const getInquiries = () => api.get('/inquiries/received');
export const updateInquiry = (id, data) => api.patch(`/inquiries/${id}`, data);

// User
export const updateProfile = (data) => api.put('/users/profile', data);

// Admin
export const getAdminStats = () => api.get('/admin/stats');
export const getAdminUsers = () => api.get('/admin/users');
export const updateUserAdmin = (id, data) => api.patch(`/admin/users/${id}`, data);
export const deleteUserAdmin = (id) => api.delete(`/admin/users/${id}`);
export const getAdminProperties = (status) =>
  api.get('/admin/properties', { params: status ? { status } : {} });
export const updatePropertyAdmin = (id, data) => api.patch(`/admin/properties/${id}`, data);

export default api;
