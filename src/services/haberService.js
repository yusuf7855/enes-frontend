import api from './api';

export const uploadService = {
  resimYukle: async (file) => {
    const formData = new FormData();
    formData.append('resim', file);
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  }
};

export const haberService = {
  tumHaberler: async (params = {}) => {
    const response = await api.get('/haberler', { params });
    return response.data;
  },

  tekHaber: async (slug) => {
    const response = await api.get(`/haberler/${slug}`);
    return response.data;
  },

  haberOlustur: async (data) => {
    const response = await api.post('/haberler', data);
    return response.data;
  },

  haberGuncelle: async (id, data) => {
    const response = await api.put(`/haberler/${id}`, data);
    return response.data;
  },

  haberSil: async (id) => {
    const response = await api.delete(`/haberler/${id}`);
    return response.data;
  },

  alanHaberleri: async (haberAlaniId, params = {}) => {
    const response = await api.get(`/haberler/alan/${haberAlaniId}`, { params });
    return response.data;
  },

  benimHaberlerim: async () => {
    const response = await api.get('/haberler/yonetici/benim-haberlerim');
    return response.data;
  }
};

export const haberAlaniService = {
  tumHaberAlanlari: async () => {
    const response = await api.get('/haber-alanlari');
    return response.data;
  },

  tekHaberAlani: async (id) => {
    const response = await api.get(`/haber-alanlari/${id}`);
    return response.data;
  },

  haberAlaniOlustur: async (data) => {
    const response = await api.post('/haber-alanlari', data);
    return response.data;
  },

  haberAlaniGuncelle: async (id, data) => {
    const response = await api.put(`/haber-alanlari/${id}`, data);
    return response.data;
  },

  haberAlaniSil: async (id) => {
    const response = await api.delete(`/haber-alanlari/${id}`);
    return response.data;
  },

  benimAlanlarim: async () => {
    const response = await api.get('/haber-alanlari/yonetici/benim-alanlarim');
    return response.data;
  }
};