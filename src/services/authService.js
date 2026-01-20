import api from './api';

export const authService = {
  kayit: async (data) => {
    const response = await api.post('/auth/kayit', data);
    return response.data;
  },

  giris: async (data) => {
    const response = await api.post('/auth/giris', data);
    if (response.data.success) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  cikis: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  beniGetir: async () => {
    const response = await api.get('/auth/ben');
    return response.data;
  },

  sifreGuncelle: async (data) => {
    const response = await api.put('/auth/sifre-guncelle', data);
    return response.data;
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user?.rol === 'sistem_yoneticisi';
  },

  isAlanYoneticisi: () => {
    const user = authService.getCurrentUser();
    return user?.rol === 'alan_yoneticisi' || user?.rol === 'sistem_yoneticisi';
  },

  isOnayliUye: () => {
    const user = authService.getCurrentUser();
    return user?.onayDurumu === 'onaylandi';
  }
};