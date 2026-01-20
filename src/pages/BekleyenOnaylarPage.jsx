import { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  Chip,
  Alert,
  CircularProgress
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { userService } from '../services/userService';

const BekleyenOnaylarPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadBekleyenOnaylar();
  }, []);

  const loadBekleyenOnaylar = async () => {
    setLoading(true);
    try {
      const response = await userService.bekleyenOnaylar();
      setUsers(response.users || []);
    } catch (err) {
      setError('Bekleyen onaylar yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleOnayDurumuGuncelle = async (userId, onayDurumu) => {
    try {
      await userService.onayDurumuGuncelle(userId, onayDurumu);
      setSuccess(`Kullanıcı ${onayDurumu === 'onaylandi' ? 'onaylandı' : 'reddedildi'}`);
      loadBekleyenOnaylar();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('İşlem gerçekleştirilemedi');
      setTimeout(() => setError(''), 3000);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Bekleyen Üyelik Onayları
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      {users.length === 0 ? (
        <Alert severity="info">Bekleyen onay bulunmamaktadır.</Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Ad Soyad</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Kayıt Tarihi</strong></TableCell>
                <TableCell><strong>Durum</strong></TableCell>
                <TableCell align="center"><strong>İşlemler</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user._id}>
                  <TableCell>
                    {user.ad} {user.soyad}
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    {new Date(user.olusturulmaTarihi).toLocaleDateString('tr-TR')}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={user.onayDurumu === 'beklemede' ? 'Bekliyor' : user.onayDurumu}
                      color="warning"
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        startIcon={<CheckIcon />}
                        onClick={() => handleOnayDurumuGuncelle(user._id, 'onaylandi')}
                      >
                        Onayla
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        startIcon={<CloseIcon />}
                        onClick={() => handleOnayDurumuGuncelle(user._id, 'reddedildi')}
                      >
                        Reddet
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default BekleyenOnaylarPage;