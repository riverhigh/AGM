import api from './api';

export const reviewService = {
  createReview: async (data) => {
    const response = await api.post('/reviews', data);
    return response.data;
  },

  getArtisanReviews: async (artisanId, page = 1) => {
    const response = await api.get(`/reviews/artisan/${artisanId}`, { params: { page } });
    return response.data;
  }
};
