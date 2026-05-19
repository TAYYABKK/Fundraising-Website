import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    // Support either 'token' or 'access' keys (some flows save 'access')
    const token = localStorage.getItem('token') || localStorage.getItem('access');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
};

// Campaign API calls
export const campaignAPI = {
  getAll: (params) => api.get('/campaigns/', { params }),
  getById: (id) => api.get(`/campaigns/${id}/`),
  create: (data) => {
    if (data instanceof FormData) {
      return api.post('/campaigns/', data, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    return api.post('/campaigns/', data);
  },
  update: (id, data) => api.put(`/campaigns/${id}/`, data),
  delete: (id) => api.delete(`/campaigns/${id}/`),
  myCampaigns: () => api.get('/campaigns/my_campaigns/'),
  fundedCampaigns: () => api.get('/campaigns/funded_campaigns/'),
  donate: (id, data) => api.post(`/campaigns/${id}/donate/`, data),
  comment: (id, data) => api.post(`/campaigns/${id}/comment/`, data),
};

// User API calls
export const userAPI = {
  getProfile: () => api.get('/users/me/'),
  updateProfile: (data) => api.put('/users/update_profile/', data),
  getUser: (id) => api.get(`/users/${id}/`),
};

// Donation API calls
export const donationAPI = {
  getAll: (params) => api.get('/donations/', { params }),
  myDonations: () => api.get('/donations/my_donations/'),
};

// Payment proofs API
export const paymentAPI = {
  create: (formData) => api.post('/payment_proofs/', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

export const cryptoAPI = {
  create: (data) => api.post('/crypto_transactions/', data),
  myList: () => api.get('/crypto_transactions/'),
};

// Comment API calls
export const commentAPI = {
  getAll: (params) => api.get('/comments/', { params }),
  create: (data) => api.post('/comments/', data),
  update: (id, data) => api.put(`/comments/${id}/`, data),
  delete: (id) => api.delete(`/comments/${id}/`),
};

export default api;
