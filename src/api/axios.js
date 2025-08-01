// src/api/axios.js
import axios from 'axios';

// Create an instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // ✅ avec préfixe VITE_
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// Optional: Add interceptors
axiosInstance.interceptors.request.use(
  (config) => {
    // Add auth token if needed
    const token = localStorage.getItem('token'); // or context/state
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Global error handling
    if (error.response?.status === 401) {
      // redirect to login, logout, etc.
      console.warn('Unauthorized. Redirecting...');
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
