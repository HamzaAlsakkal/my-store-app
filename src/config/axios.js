import axios from 'axios';

// This is the API server we're connecting to
const API_BASE_URL = 'https://api.ecommerce.qafdev.com';

// Create an axios instance with default settings
const api = axios.create({
  baseURL: API_BASE_URL,          // All requests will start with this URL
  timeout: 10000,                 // Wait max 10 seconds for response
  headers: {
    'Content-Type': 'application/json',  // Tell server we're sending JSON
  },
});

// This runs BEFORE every request - adds the login token
api.interceptors.request.use(
  (config) => {
    // Get the saved login token from browser storage
    const token = localStorage.getItem('authToken');
    if (token) {
      // Add token to request headers so server knows we're logged in
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// This runs AFTER every response - handles errors
api.interceptors.response.use(
  (response) => response,  // If successful, just return the response
  (error) => {
    // If we get 401 error (unauthorized), user needs to login again
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');  // Remove old token
      localStorage.removeItem('user');       // Remove user info
      window.location.href = '/login';       // Redirect to login page
    }
    return Promise.reject(error);
  }
);

// Export this so other files can use it
export default api;