import api from './api';

export const userService = {
  tumKullanicilar: async () => {
    const response = await api.get('/users');
    return response.data;
  },

  bekleyenOnaylar: async () => {
    const response = await api.get('/users/bekleyen-onaylar');
    return response.data;
  },

  onayDurumuGuncelle: async (id, onayDurumu) => {
    const response = await api.put(`/users/${id}/onay-durumu`, { onayDurumu });
    return response.data;
  },

  rolGuncelle: async (id, rol) => {
    const response = await api.put(`/users/${id}/rol`, { rol });
    return response.data;
  },

  tekKullanici: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  kullaniciSil: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },

  alanYoneticisiAdaylari: async () => {
    const response = await api.get('/users/alan-yoneticisi-adaylari');
    return response.data;
  }
};