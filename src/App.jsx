import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

// Pages
import HomePage from './pages/Homepage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HaberDetayPage from './pages/HaberDetayPage';
import DashboardPage from './pages/DashboardPage';
import HaberOlusturPage from './pages/HaberOlusturPage';
import BekleyenOnaylarPage from './pages/BekleyenOnaylarPage';
import BenimHaberlerimPage from './pages/BenimHaberlerimPage';
import HaberAlanlariPage from './pages/HaberAlanlariPage';
import KullanicilarPage from './pages/KullanicilarPage';
import ProfilPage from './pages/ProfilPage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/giris" element={<LoginPage />} />
            <Route path="/kayit" element={<RegisterPage />} />
            <Route path="/haber/:slug" element={<HaberDetayPage />} />

            {/* Protected Routes - Tüm giriş yapmış kullanıcılar */}
            <Route 
              path="/profil" 
              element={
                <PrivateRoute>
                  <ProfilPage />
                </PrivateRoute>
              } 
            />

            {/* Protected Routes - Alan Yöneticisi ve Admin */}
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute requireAlanYoneticisi>
                  <DashboardPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/haber-olustur" 
              element={
                <PrivateRoute requireAlanYoneticisi>
                  <HaberOlusturPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/haber-duzenle/:id" 
              element={
                <PrivateRoute requireAlanYoneticisi>
                  <HaberOlusturPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/benim-haberlerim" 
              element={
                <PrivateRoute requireAlanYoneticisi>
                  <BenimHaberlerimPage />
                </PrivateRoute>
              } 
            />

            {/* Protected Routes - Sadece Admin */}
            <Route 
              path="/bekleyen-onaylar" 
              element={
                <PrivateRoute requireAdmin>
                  <BekleyenOnaylarPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/haber-alanlari" 
              element={
                <PrivateRoute requireAdmin>
                  <HaberAlanlariPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/kullanicilar" 
              element={
                <PrivateRoute requireAdmin>
                  <KullanicilarPage />
                </PrivateRoute>
              } 
            />

            {/* Catch all - 404 */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;