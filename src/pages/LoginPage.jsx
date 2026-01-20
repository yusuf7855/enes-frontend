import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link
} from '@mui/material';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { giris } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    sifre: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await giris(formData);
      
      if (response.success) {
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Giriş yapılırken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Giriş Yap
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            required
            autoFocus
          />

          <TextField
            fullWidth
            label="Şifre"
            name="sifre"
            type="password"
            value={formData.sifre}
            onChange={handleChange}
            margin="normal"
            required
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </Button>

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2">
              Hesabınız yok mu?{' '}
              <Link component={RouterLink} to="/kayit">
                Kayıt Ol
              </Link>
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Test Hesapları Bilgisi */}
      <Paper elevation={1} sx={{ p: 2, mt: 3, bgcolor: 'info.lighter' }}>
        <Typography variant="subtitle2" gutterBottom>
          Test Hesapları:
        </Typography>
        <Typography variant="body2" component="div">
          <strong>Admin:</strong> admin@habersite.com / admin123<br/>
          <strong>Alan Yöneticisi:</strong> mehmet@habersite.com / 123456<br/>
          <strong>Üye:</strong> ali@habersite.com / 123456
        </Typography>
      </Paper>
    </Container>
  );
};

export default LoginPage;