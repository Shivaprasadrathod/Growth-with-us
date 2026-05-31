import React, { createContext, useState, useEffect, useContext } from 'react';
import api, { decodeMockToken } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on application mount
  useEffect(() => {
    const restoreSession = () => {
      try {
        const token = localStorage.getItem('portfolio_jwt_token');
        if (token) {
          const decoded = decodeMockToken(token);
          if (decoded) {
            setUser({
              id: decoded.id,
              name: decoded.name,
              email: decoded.email,
              isAdmin: decoded.isAdmin,
            });
          } else {
            // Expired or corrupt token
            localStorage.removeItem('portfolio_jwt_token');
          }
        }
      } catch (err) {
        console.error('Failed to restore auth session:', err);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user: loggedUser } = response.data;
      
      localStorage.setItem('portfolio_jwt_token', token);
      setUser(loggedUser);
      return loggedUser;
    } catch (error) {
      throw error.response?.data?.message || 'Login failed. Please verify credentials.';
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/register', { name, email, password });
      const { token, user: registeredUser } = response.data;
      
      localStorage.setItem('portfolio_jwt_token', token);
      setUser(registeredUser);
      return registeredUser;
    } catch (error) {
      throw error.response?.data?.message || 'Registration failed. Please try again.';
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('portfolio_jwt_token');
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: !!user?.isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
};
