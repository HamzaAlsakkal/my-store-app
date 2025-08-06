import api from '../config/axios.js';

export const authAPI = {
  
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', {
        email: credentials.email,
        password: credentials.password
      });
      
      return response.data;
      
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', {
        name: userData.name,
        email: userData.email,
        password: userData.password
      });
      
      return response.data;
      
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
      
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
    } catch (error) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  }
};
