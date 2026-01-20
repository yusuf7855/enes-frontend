import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Button,
  Chip,
  Box,
  IconButton,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { haberAlaniService } from '../services/haberService';
import { userService } from '../services/userService';

const HaberAlanlariPage = () => {
  const navigate = useNavigate();
  const [alanlar, setAlanlar] = useState([]);
  const [kullanicilar, setKullanicilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAlan, setEditingAlan] = useState(null);
  const [formData, setFormData] = useState({
    ad: '',
    aciklama: '',
    alanYoneticileri: []
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [alanlariRes, kullanicilarRes] = await Promise.all([
        haberAlaniService.tumHaberAlanlari(),
        userService.alanYoneticisiAdaylari()
      ]);
      setAlanlar(alanlariRes.haberAlanlari || []);
      setKullanicilar(kullanicilarRes.users || []);
    } catch (err) {
      setError('Veriler yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDialogOpen = (alan = null) => {
    if (alan) {
      setEditingAlan(alan);
      setFormData({
        ad: alan.ad,
        aciklama: alan.aciklama,
        alanYoneticileri: alan.alanYoneticileri.map(y => y._id)
      });
    } else {
      setEditingAlan(null);
      setFormData({
        ad: '',
        aciklama: '',
        alanYoneticileri: []
      });
    }
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setEditingAlan(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingAlan) {
        await haberAlaniService.haberAlaniGuncelle(editingAlan._id, formData);
        setSuccess('Haber alanı güncellendi');
      } else {
        await haberAlaniService.haberAlaniOlustur(formData);
        setSuccess('Haber alanı oluşturuldu');
      }
      handleDialogClose();
      loadData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Bir hata oluştu');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleSil = async (id) => {
    if (!window.confirm('Bu haber alanını silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await haberAlaniService.haberAlaniSil(id);
      setSuccess('Haber alanı silindi');
      loadData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Haber alanı silinirken bir hata oluştu');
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Haber Alanları
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleDialogOpen()}
        >
          Yeni Alan Ekle
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      {alanlar.length === 0 ? (
        <Alert severity="info">Henüz haber alanı bulunmamaktadır.</Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Alan Adı</strong></TableCell>
                <TableCell><strong>Açıklama</strong></TableCell>
                <TableCell><strong>Alan Yöneticileri</strong></TableCell>
                <TableCell><strong>Oluşturulma</strong></TableCell>
                <TableCell align="center"><strong>İşlemler</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {alanlar.map((alan) => (
                <TableRow key={alan._id} hover>
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                      {alan.ad}
                    </Typography>
                  </TableCell>
                  <TableCell>{alan.aciklama}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                      {alan.alanYoneticileri?.map((yonetici) => (
                        <Chip
                          key={yonetici._id}
                          label={`${yonetici.ad} ${yonetici.soyad}`}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell>
                    {new Date(alan.olusturulmaTarihi).toLocaleDateString('tr-TR')}
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <IconButton
                        color="info"
                        size="small"
                        onClick={() => handleDialogOpen(alan)}
                        title="Düzenle"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleSil(alan._id)}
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
      )}

      {/* Dialog */}
      <Dialog open={dialogOpen} onClose={handleDialogClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingAlan ? 'Haber Alanı Düzenle' : 'Yeni Haber Alanı'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Alan Adı"
            value={formData.ad}
            onChange={(e) => setFormData({ ...formData, ad: e.target.value })}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Açıklama"
            value={formData.aciklama}
            onChange={(e) => setFormData({ ...formData, aciklama: e.target.value })}
            margin="normal"
            multiline
            rows={3}
            required
          />
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Alan Yöneticileri</InputLabel>
            <Select
              multiple
              value={formData.alanYoneticileri}
              onChange={(e) => setFormData({ ...formData, alanYoneticileri: e.target.value })}
              input={<OutlinedInput label="Alan Yöneticileri" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => {
                    const kullanici = kullanicilar.find(k => k._id === value);
                    return (
                      <Chip
                        key={value}
                        label={kullanici ? `${kullanici.ad} ${kullanici.soyad}` : value}
                        size="small"
                      />
                    );
                  })}
                </Box>
              )}
            >
              {kullanicilar.map((kullanici) => (
                <MenuItem key={kullanici._id} value={kullanici._id}>
                  {kullanici.ad} {kullanici.soyad} ({kullanici.email})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>İptal</Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained"
            disabled={!formData.ad || !formData.aciklama || formData.alanYoneticileri.length === 0}
          >
            {editingAlan ? 'Güncelle' : 'Oluştur'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default HaberAlanlariPage;