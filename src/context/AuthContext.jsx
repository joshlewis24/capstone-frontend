import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      setUser({ loggedIn: true });
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    
    const { accessToken, tokenType, refreshToken } = response.data.data;
    
    // Save both access token and refresh token in localStorage
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('tokenType', tokenType);
    localStorage.setItem('refreshToken', refreshToken); // 👈 Store refresh token
    
    setUser({ loggedIn: true });
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      // Clear all tokens from localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('tokenType');
      localStorage.removeItem('refreshToken'); // 👈 Remove refresh token
      setUser(null);
    }
  };

  const authContextValue = { user, login, logout };

  return (
    <AuthContext.Provider value={authContextValue}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};