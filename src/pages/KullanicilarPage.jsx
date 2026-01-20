import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Box,
  IconButton,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { userService } from '../services/userService';

const KullanicilarPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRol, setNewRol] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await userService.tumKullanicilar();
      setUsers(response.users || []);
    } catch (err) {
      setError('Kullanıcılar yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleRolGuncelle = (user) => {
    setSelectedUser(user);
    setNewRol(user.rol);
    setDialogOpen(true);
  };

  const handleRolGuncellemeOnayla = async () => {
    try {
      await userService.rolGuncelle(selectedUser._id, newRol);
      setSuccess('Kullanıcı rolü güncellendi');
      setDialogOpen(false);
      loadUsers();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Rol güncellenirken bir hata oluştu');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleKullaniciSil = async (userId) => {
    if (!window.confirm('Bu kullanıcıyı silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await userService.kullaniciSil(userId);
      setSuccess('Kullanıcı silindi');
      loadUsers();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Kullanıcı silinirken bir hata oluştu');
      setTimeout(() => setError(''), 3000);
    }
  };

  const getRolColor = (rol) => {
    switch (rol) {
      case 'sistem_yoneticisi': return 'error';
      case 'alan_yoneticisi': return 'primary';
      case 'uye': return 'default';
      default: return 'default';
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

  const getOnayDurumuColor = (durum) => {
    switch (durum) {
      case 'onaylandi': return 'success';
      case 'beklemede': return 'warning';
      case 'reddedildi': return 'error';
      default: return 'default';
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
        Kullanıcı Yönetimi
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Ad Soyad</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Rol</strong></TableCell>
              <TableCell><strong>Onay Durumu</strong></TableCell>
              <TableCell><strong>Kayıt Tarihi</strong></TableCell>
              <TableCell align="center"><strong>İşlemler</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user._id} hover>
                <TableCell>
                  <Typography variant="body2">
                    {user.ad} {user.soyad}
                  </Typography>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Chip
                    label={getRolText(user.rol)}
                    size="small"
                    color={getRolColor(user.rol)}
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={getOnayDurumuText(user.onayDurumu)}
                    size="small"
                    color={getOnayDurumuColor(user.onayDurumu)}
                  />
                </TableCell>
                <TableCell>
                  {new Date(user.olusturulmaTarihi).toLocaleDateString('tr-TR')}
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                    <IconButton
                      color="info"
                      size="small"
                      onClick={() => handleRolGuncelle(user)}
                      title="Rol Değiştir"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => handleKullaniciSil(user._id)}
                      title="Sil"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Toplam {users.length} kullanıcı
        </Typography>
      </Box>

      {/* Rol Güncelleme Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Kullanıcı Rolü Güncelle</DialogTitle>
        <DialogContent sx={{ minWidth: 400, pt: 2 }}>
          {selectedUser && (
            <>
              <Typography variant="body2" sx={{ mb: 2 }}>
                <strong>{selectedUser.ad} {selectedUser.soyad}</strong> için yeni rol seçin:
              </Typography>
              <FormControl fullWidth>
                <InputLabel>Rol</InputLabel>
                <Select
                  value={newRol}
                  label="Rol"
                  onChange={(e) => setNewRol(e.target.value)}
                >
                  <MenuItem value="uye">Üye</MenuItem>
                  <MenuItem value="alan_yoneticisi">Alan Yöneticisi</MenuItem>
                  <MenuItem value="sistem_yoneticisi">Sistem Yöneticisi</MenuItem>
                </Select>
              </FormControl>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>İptal</Button>
          <Button onClick={handleRolGuncellemeOnayla} variant="contained">
            Güncelle
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default KullanicilarPage;