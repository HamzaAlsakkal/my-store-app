import api from '../config/axios.js';

// All product related API calls
export const productsAPI = {
  
  // GET ALL PRODUCTS - fetches product list from server
  getAllProducts: async (params = {}) => {
    try {
      // Send GET request to /products endpoint with optional filters
      const response = await api.get('/products', { params });
      
      return response.data;
      
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // GET SINGLE PRODUCT - fetches one product by ID
  getProductById: async (id) => {
    try {
      // Send GET request to /products/{id} endpoint
      const response = await api.get(`/products/${id}`);
      
      return response.data;
      
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // SEARCH PRODUCTS - searches products by keyword
  searchProducts: async (query) => {
    try {
      // Send GET request to /products/search with query parameter
      const response = await api.get(`/products/search?q=${encodeURIComponent(query)}`);
      
      return response.data;
      
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // GET CATEGORIES - fetches product categories
  getCategories: async () => {
    try {
      // Send GET request to /categories endpoint
      const response = await api.get('/categories');
      
      return response.data;
      
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};