import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/authAPI.js';

// Create context to share authentication state
const AuthContext = createContext();

// Custom hook to use authentication context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Provider component to wrap the entire app
export const AuthProvider = ({ children }) => {
  // State variables to track authentication
  const [user, setUser] = useState(null);                    // Current user info
  const [loading, setLoading] = useState(true);              // Loading state
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Login status

  // Check if user is already logged in when app starts
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Check if user has valid login token
  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const savedUser = localStorage.getItem('user');
      
      if (token && savedUser) {
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
      }
      
    } catch (error) {
      logout(); // Clear any corrupted data
    } finally {
      setLoading(false);
    }
  };

  // LOGIN FUNCTION - called when user submits login form
  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      
      // Try different possible token locations
      const token = response.access_token || response.data?.access_token || response.token;
      const userData = response.user || response.data?.user || { email: credentials.email };
      
      if (!token) {
        throw new Error('No token received from server');
      }
      
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setUser(userData);
      setIsAuthenticated(true);
      
      return { success: true };
      
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'Login failed. Please check your credentials.' 
      };
    }
  };

  // REGISTER FUNCTION - called when user submits registration form
  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      return { success: true, data: response };
      
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'Registration failed. Please try again.' 
      };
    }
  };

  // LOGOUT FUNCTION - called when user clicks logout
  const logout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Silent fail - logout anyway
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  };

  // Values available to all components
  const value = {
    user,              // Current user object
    isAuthenticated,   // Boolean: is user logged in?
    loading,          // Boolean: is auth check in progress?
    login,            // Function: log user in
    register,         // Function: register new user
    logout            // Function: log user out
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};