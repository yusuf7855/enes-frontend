import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormLabel,
  CircularProgress
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { haberService, haberAlaniService, uploadService } from '../services/haberService';

const HaberOlusturPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    baslik: '',
    ozet: '',
    icerik: '',
    haberAlani: '',
    haberTipi: 'herkese_acik',
    etiketler: [],
    yayinDurumu: 'taslak',
    kapakResmi: ''
  });

  const [haberAlanlari, setHaberAlanlari] = useState([]);
  const [etiketInput, setEtiketInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resimYukleniyor, setResimYukleniyor] = useState(false);
  const [resimOnizleme, setResimOnizleme] = useState('');

  useEffect(() => {
    loadHaberAlanlari();
    if (isEdit) {
      loadHaber();
    }
  }, [id]);

  const loadHaberAlanlari = async () => {
    try {
      const response = await haberAlaniService.tumHaberAlanlari();
      setHaberAlanlari(response.haberAlanlari || []);
    } catch (err) {
      console.error('Haber alanları yüklenemedi:', err);
    }
  };

  const loadHaber = async () => {
    // Not: Bu fonksiyon düzenleme için kullanılacak
    // Backend'de slug ile getirme yerine ID ile getirme endpoint'i gerekebilir
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEtiketEkle = () => {
    if (etiketInput.trim() && !formData.etiketler.includes(etiketInput.trim())) {
      setFormData({
        ...formData,
        etiketler: [...formData.etiketler, etiketInput.trim()]
      });
      setEtiketInput('');
    }
  };

  const handleEtiketSil = (etiketToDelete) => {
    setFormData({
      ...formData,
      etiketler: formData.etiketler.filter((etiket) => etiket !== etiketToDelete)
    });
  };

  const handleResimYukle = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Önizleme göster
    const reader = new FileReader();
    reader.onloadend = () => {
      setResimOnizleme(reader.result);
    };
    reader.readAsDataURL(file);

    // Sunucuya yükle
    setResimYukleniyor(true);
    try {
      const response = await uploadService.resimYukle(file);
      setFormData({
        ...formData,
        kapakResmi: response.dosyaYolu
      });
    } catch (err) {
      setError('Resim yüklenirken bir hata oluştu');
      setResimOnizleme('');
    } finally {
      setResimYukleniyor(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEdit) {
        await haberService.haberGuncelle(id, formData);
      } else {
        await haberService.haberOlustur(formData);
      }
      navigate('/benim-haberlerim');
    } catch (err) {
      setError(err.response?.data?.message || 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          {isEdit ? 'Haber Düzenle' : 'Yeni Haber Oluştur'}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          {/* Kapak Resmi Yükleme */}
          <Box sx={{ mt: 2, mb: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Kapak Resmi
            </Typography>
            <Box
              sx={{
                border: '2px dashed #ccc',
                borderRadius: 2,
                p: 3,
                textAlign: 'center',
                cursor: 'pointer',
                '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' },
                position: 'relative',
                minHeight: 200,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                overflow: 'hidden'
              }}
              onClick={() => document.getElementById('resim-input').click()}
            >
              {resimYukleniyor ? (
                <CircularProgress />
              ) : resimOnizleme || formData.kapakResmi ? (
                <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
                  <img
                    src={resimOnizleme || `http://localhost:5000${formData.kapakResmi}`}
                    alt="Kapak resmi önizleme"
                    style={{
                      maxWidth: '100%',
                      maxHeight: 250,
                      objectFit: 'contain'
                    }}
                  />
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    Değiştirmek için tıklayın
                  </Typography>
                </Box>
              ) : (
                <>
                  <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Kapak resmi yüklemek için tıklayın
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    JPG, PNG, GIF, WEBP (Max 5MB)
                  </Typography>
                </>
              )}
            </Box>
            <input
              id="resim-input"
              type="file"
              accept="image/*"
              onChange={handleResimYukle}
              style={{ display: 'none' }}
            />
          </Box>

          <TextField
            fullWidth
            label="Başlık"
            name="baslik"
            value={formData.baslik}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Özet"
            name="ozet"
            value={formData.ozet}
            onChange={handleChange}
            margin="normal"
            required
            multiline
            rows={2}
            helperText="En fazla 500 karakter"
          />

          <TextField
            fullWidth
            label="İçerik"
            name="icerik"
            value={formData.icerik}
            onChange={handleChange}
            margin="normal"
            required
            multiline
            rows={10}
          />

          <FormControl fullWidth margin="normal" required>
            <InputLabel>Haber Alanı</InputLabel>
            <Select
              name="haberAlani"
              value={formData.haberAlani}
              onChange={handleChange}
              label="Haber Alanı"
            >
              {haberAlanlari.map((alan) => (
                <MenuItem key={alan._id} value={alan._id}>
                  {alan.ad}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl component="fieldset" margin="normal">
            <FormLabel component="legend">Haber Tipi</FormLabel>
            <RadioGroup
              name="haberTipi"
              value={formData.haberTipi}
              onChange={handleChange}
              row
            >
              <FormControlLabel 
                value="herkese_acik" 
                control={<Radio />} 
                label="Herkese Açık" 
              />
              <FormControlLabel 
                value="sadece_uyelere" 
                control={<Radio />} 
                label="Sadece Üyelere" 
              />
            </RadioGroup>
          </FormControl>

          <FormControl fullWidth margin="normal">
            <InputLabel>Yayın Durumu</InputLabel>
            <Select
              name="yayinDurumu"
              value={formData.yayinDurumu}
              onChange={handleChange}
              label="Yayın Durumu"
            >
              <MenuItem value="taslak">Taslak</MenuItem>
              <MenuItem value="yayinda">Yayında</MenuItem>
              <MenuItem value="arsivlendi">Arşivlendi</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Etiketler
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField
                size="small"
                value={etiketInput}
                onChange={(e) => setEtiketInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleEtiketEkle())}
                placeholder="Etiket ekle..."
              />
              <Button onClick={handleEtiketEkle} variant="outlined">
                Ekle
              </Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {formData.etiketler.map((etiket, index) => (
                <Chip
                  key={index}
                  label={etiket}
                  onDelete={() => handleEtiketSil(etiket)}
                />
              ))}
            </Box>
          </Box>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
            >
              {loading ? 'Kaydediliyor...' : isEdit ? 'Güncelle' : 'Oluştur'}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate(-1)}
            >
              İptal
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default HaberOlusturPage;