import api from './api';

export const artisanService = {
  getArtisans: async (params) => {
    const response = await api.get('/artisans', { params });
    return response.data;
  },

  getArtisanById: async (id) => {
    const response = await api.get(`/artisans/${id}`);
    return response.data;
  },

  getArtisanReviews: async (id, page = 1) => {
    const response = await api.get(`/artisans/${id}/reviews`, { params: { page } });
    return response.data;
  },

  updateProfile: async (id, data) => {
    const response = await api.patch(`/artisans/${id}`, data);
    return response.data;
  },

  toggleAvailability: async (id, isAvailable) => {
    const response = await api.patch(`/artisans/${id}/availability`, { is_available: isAvailable });
    return response.data;
  }
};
