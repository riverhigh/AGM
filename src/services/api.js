import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// For Android emulator: 10.0.2.2 maps to host machine localhost
// For physical device: replace with your machine's local IP (e.g. 192.168.1.x)
const DEV_URL = 'http://10.0.2.2:3000';
const PROD_URL = 'https://agm-rudl.onrender.com'; // Live Render deployment

export const API_BASE_URL = __DEV__ ? DEV_URL : PROD_URL;

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  // Render free tier has cold starts (~30s delay after inactivity)
  timeout: __DEV__ ? 15000 : 35000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Attach JWT token to every request
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('agm_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 globally (token expired)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.multiRemove(['agm_token', 'agm_user', 'agm_user_type']);
      // Should ideally trigger an event to AppContext to logout, but handled by the next app reload
    }
    return Promise.reject(error);
  }
);

export default api;
