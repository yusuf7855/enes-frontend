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
  CircularProgress
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { haberService } from '../services/haberService';

const BenimHaberlerimPage = () => {
  const navigate = useNavigate();
  const [haberler, setHaberler] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadHaberler();
  }, []);

  const loadHaberler = async () => {
    setLoading(true);
    try {
      const response = await haberService.benimHaberlerim();
      setHaberler(response.haberler || []);
    } catch (err) {
      setError('Haberler yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleSil = async (id) => {
    if (!window.confirm('Bu haberi silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await haberService.haberSil(id);
      setSuccess('Haber başarıyla silindi');
      loadHaberler();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Haber silinirken bir hata oluştu');
      setTimeout(() => setError(''), 3000);
    }
  };

  const getYayinDurumuColor = (durum) => {
    switch (durum) {
      case 'yayinda': return 'success';
      case 'taslak': return 'warning';
      case 'arsivlendi': return 'default';
      default: return 'default';
    }
  };

  const getYayinDurumuText = (durum) => {
    switch (durum) {
      case 'yayinda': return 'Yayında';
      case 'taslak': return 'Taslak';
      case 'arsivlendi': return 'Arşivlendi';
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Haberlerim
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/haber-olustur')}
        >
          Yeni Haber Ekle
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      {haberler.length === 0 ? (
        <Alert severity="info">
          Henüz haber oluşturmadınız. 
          <Button onClick={() => navigate('/haber-olustur')} sx={{ ml: 1 }}>
            İlk Haberinizi Oluşturun
          </Button>
        </Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Başlık</strong></TableCell>
                <TableCell><strong>Haber Alanı</strong></TableCell>
                <TableCell><strong>Tip</strong></TableCell>
                <TableCell><strong>Durum</strong></TableCell>
                <TableCell align="center"><strong>Görüntülenme</strong></TableCell>
                <TableCell><strong>Tarih</strong></TableCell>
                <TableCell align="center"><strong>İşlemler</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {haberler.map((haber) => (
                <TableRow key={haber._id} hover>
                  <TableCell>{haber.baslik}</TableCell>
                  <TableCell>
                    <Chip 
                      label={haber.haberAlani?.ad || 'N/A'} 
                      size="small" 
                      color="primary" 
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    {haber.haberTipi === 'sadece_uyelere' ? (
                      <Chip label="Sadece Üyelere" size="small" color="warning" />
                    ) : (
                      <Chip label="Herkese Açık" size="small" color="success" />
                    )}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={getYayinDurumuText(haber.yayinDurumu)} 
                      size="small" 
                      color={getYayinDurumuColor(haber.yayinDurumu)}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                      <VisibilityIcon fontSize="small" color="action" />
                      {haber.goruntulemeSayisi || 0}
                    </Box>
                  </TableCell>
                  <TableCell>
                    {new Date(haber.olusturulmaTarihi).toLocaleDateString('tr-TR')}
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <IconButton
                        color="primary"
                        size="small"
                        onClick={() => navigate(`/haber/${haber.slug}`)}
                        title="Görüntüle"
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton
                        color="info"
                        size="small"
                        onClick={() => navigate(`/haber-duzenle/${haber._id}`)}
                        title="Düzenle"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleSil(haber._id)}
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

      {haberler.length > 0 && (
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Toplam {haberler.length} haber
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default BenimHaberlerimPage;