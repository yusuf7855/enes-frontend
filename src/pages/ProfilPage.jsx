import { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  Alert,
  Divider,
  Chip,
  Grid
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';

const ProfilPage = () => {
  const { user } = useAuth();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [sifreFormData, setSifreFormData] = useState({
    mevcutSifre: '',
    yeniSifre: '',
    yeniSifreTekrar: ''
  });

  const handleSifreGuncelle = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (sifreFormData.yeniSifre !== sifreFormData.yeniSifreTekrar) {
      setError('Yeni şifreler eşleşmiyor');
      return;
    }

    if (sifreFormData.yeniSifre.length < 6) {
      setError('Yeni şifre en az 6 karakter olmalıdır');
      return;
    }

    setLoading(true);

    try {
      await authService.sifreGuncelle({
        mevcutSifre: sifreFormData.mevcutSifre,
        yeniSifre: sifreFormData.yeniSifre
      });
      setSuccess('Şifreniz başarıyla güncellendi');
      setSifreFormData({
        mevcutSifre: '',
        yeniSifre: '',
        yeniSifreTekrar: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Şifre güncellenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const getRolText = (rol) => {
    switch (rol) {
      case 'sistem_yoneticisi': return 'Sistem Yöneticisi';
      case 'alan_yoneticisi': return 'Alan Yöneticisi';
      case 'uye': return 'Üye';
      default: return rol;
    }
  };

  const getOnayDurumuText = (durum) => {
    switch (durum) {
      case 'onaylandi': return 'Onaylandı';
      case 'beklemede': return 'Beklemede';
      case 'reddedildi': return 'Reddedildi';
      default: return durum;
    }
  };

  const getOnayDurumuColor = (durum) => {
    switch (durum) {
      case 'onaylandi': return 'success';
      case 'beklemede': return 'warning';
      case 'reddedildi': return 'error';
      default: return 'default';
    }
  };

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">Kullanıcı bilgisi yüklenemedi</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Profilim
      </Typography>

      {/* Kullanıcı Bilgileri */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <PersonIcon sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
          <Box>
            <Typography variant="h5">
              {user.ad} {user.soyad}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.email}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="text.secondary">
              Rol
            </Typography>
            <Chip 
              label={getRolText(user.rol)} 
              color="primary" 
              size="small"
              sx={{ mt: 0.5 }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="text.secondary">
              Onay Durumu
            </Typography>
            <Chip 
              label={getOnayDurumuText(user.onayDurumu)} 
              color={getOnayDurumuColor(user.onayDurumu)}
              size="small"
              sx={{ mt: 0.5 }}
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body2" color="text.secondary">
              Kayıt Tarihi
            </Typography>
            <Typography variant="body1" sx={{ mt: 0.5 }}>
              {new Date(user.olusturulmaTarihi).toLocaleDateString('tr-TR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Typography>
          </Grid>
          {user.yoneticiOlduguAlanlar && user.yoneticiOlduguAlanlar.length > 0 && (
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Yönettiğiniz Alanlar
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 0.5 }}>
                {user.yoneticiOlduguAlanlar.map((alan) => (
                  <Chip 
                    key={alan._id} 
                    label={alan.ad} 
                    size="small" 
                    color="secondary"
                    variant="outlined"
                  />
                ))}
              </Box>
            </Grid>
          )}
        </Grid>
      </Paper>

      {/* Şifre Güncelleme */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <LockIcon sx={{ fontSize: 32, mr: 2, color: 'secondary.main' }} />
          <Typography variant="h6">
            Şifre Değiştir
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Box component="form" onSubmit={handleSifreGuncelle}>
          <TextField
            fullWidth
            label="Mevcut Şifre"
            type="password"
            value={sifreFormData.mevcutSifre}
            onChange={(e) => setSifreFormData({ ...sifreFormData, mevcutSifre: e.target.value })}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Yeni Şifre"
            type="password"
            value={sifreFormData.yeniSifre}
            onChange={(e) => setSifreFormData({ ...sifreFormData, yeniSifre: e.target.value })}
            margin="normal"
            required
            helperText="En az 6 karakter"
          />

          <TextField
            fullWidth
            label="Yeni Şifre Tekrar"
            type="password"
            value={sifreFormData.yeniSifreTekrar}
            onChange={(e) => setSifreFormData({ ...sifreFormData, yeniSifreTekrar: e.target.value })}
            margin="normal"
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="secondary"
            size="large"
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? 'Güncelleniyor...' : 'Şifre Güncelle'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default ProfilPage;