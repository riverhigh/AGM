import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/authService';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'customer' | 'artisan'
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const token = await AsyncStorage.getItem('agm_token');
      const storedType = await AsyncStorage.getItem('agm_user_type');
      
      if (token) {
        // Fetch fresh user profile from API
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
        setUserType(currentUser.user_type);
        await AsyncStorage.setItem('agm_user_type', currentUser.user_type);
      }
    } catch (e) {
      console.log('Load user error:', e);
      // If error (e.g. 401), logout
      await authService.logout();
      setUser(null);
      setUserType(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (userData, token, type) => {
    setUser(userData);
    setUserType(type);
    await AsyncStorage.setItem('agm_token', token);
    await AsyncStorage.setItem('agm_user_type', type);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      console.log('Logout error', e);
    } finally {
      setUser(null);
      setUserType(null);
    }
  };

  const updateUser = async (updates) => {
    try {
      const updatedUser = await authService.updateProfile(updates);
      setUser(updatedUser);
    } catch (e) {
      console.log('Update profile error', e);
      throw e;
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      userType,
      isLoading,
      login,
      logout,
      updateUser,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
