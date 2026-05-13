import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const IMAGE_BASE_URL = process.env.REACT_APP_IMAGE_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Items API
export const getItems = (params = {}) => {
  return api.get('/items', { params });
};

export const getItem = (id) => {
  return api.get(`/items/${id}`);
};

export const createItem = (formData) => {
  return api.post('/items', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const claimItem = (id) => {
  return api.patch(`/items/${id}/claim`);
};

export const updateItem = (id, formData) => {
  return api.put(`/items/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const deleteItem = (id) => {
  return api.delete(`/items/${id}`);
};

// Auth API
export const register = (userData) => {
  return api.post('/auth/register', userData);
};

export const login = (credentials) => {
  return api.post('/auth/login', credentials);
};

export const getCurrentUser = () => {
  return api.get('/auth/me');
};

export default api;
