import React, { createContext, useContext, useState, useEffect } from 'react';
import ApiService from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const session = localStorage.getItem('session');
    
    if (savedUser && session) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('session');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    try {
      console.log('Attempting login with:', credentials);
      
      const response = await ApiService.adminLogin(credentials.username, credentials.password);
      
      console.log('Login response received:', response);
      
      // Check if login was successful
      if (response) {
        // Handle different response formats
        let userData;
        let sessionToken;
        
        if (typeof response === 'string') {
          // If response is a string, it might be the session token
          sessionToken = response;
          userData = {
            name: credentials.username,
            session: sessionToken
          };
        } else if (response.session) {
          // If response is an object with session
          sessionToken = response.session;
          userData = {
            name: credentials.username,
            ...response
          };
        } else {
          // If response doesn't have session, but login was successful (200 OK)
          userData = {
            name: credentials.username,
            ...response
          };
        }
        
        // Store user data
        if (sessionToken) {
          localStorage.setItem('session', sessionToken);
        }
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        
        return { success: true, data: response };
      } else {
        return { 
          success: false, 
          error: 'Invalid response from server' 
        };
      }
    } catch (error) {
      console.error('Login error:', error);
      
      let errorMessage = 'Login failed. Please try again.';
      
      if (error.message.includes('404')) {
        errorMessage = 'Invalid username or password.';
      } else if (error.message.includes('403')) {
        errorMessage = 'Access forbidden. Check your credentials.';
      } else if (error.message.includes('500')) {
        errorMessage = 'Server error. Please try again later.';
      } else if (error.message.includes('Network')) {
        errorMessage = 'Network error. Please check your connection.';
      }
      
      return { 
        success: false, 
        error: errorMessage 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await ApiService.adminLogout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};