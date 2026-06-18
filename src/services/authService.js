import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const authService = {
  login: async (phone, password, userType) => {
    const response = await api.post('/auth/login', { phone, password, user_type: userType });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  logout: async () => {
    await AsyncStorage.multiRemove(['agm_token', 'agm_user', 'agm_user_type']);
  },

  getCurrentUser: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },
  
  updateProfile: async (data) => {
    const response = await api.patch('/users/me', data);
    return response.data;
  }
};
