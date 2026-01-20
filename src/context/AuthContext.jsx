import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(authService.getCurrentUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (authService.isAuthenticated()) {
        try {
          const response = await authService.beniGetir();
          setUser(response.user);
          localStorage.setItem('user', JSON.stringify(response.user));
        } catch (error) {
          authService.cikis();
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const giris = async (data) => {
    const response = await authService.giris(data);
    setUser(response.user);
    return response;
  };

  const cikis = () => {
    authService.cikis();
    setUser(null);
  };

  const kayit = async (data) => {
    return await authService.kayit(data);
  };

  const isAuthenticated = () => {
    return !!user;
  };

  const isAdmin = () => {
    return user?.rol === 'sistem_yoneticisi';
  };

  const isAlanYoneticisi = () => {
    return user?.rol === 'alan_yoneticisi' || user?.rol === 'sistem_yoneticisi';
  };

  const isOnayliUye = () => {
    return user?.onayDurumu === 'onaylandi';
  };

  const value = {
    user,
    loading,
    giris,
    cikis,
    kayit,
    isAuthenticated,
    isAdmin,
    isAlanYoneticisi,
    isOnayliUye
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};