import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Chip,
  Divider,
  CircularProgress,
  Alert,
  Button,
  Avatar,
  Grid,
  Breadcrumbs,
  Link
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { haberService } from '../services/haberService';
import { useAuth } from '../context/AuthContext';
import { LeftSidebar, RightSidebar } from '../components/Sidebars';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const HaberDetayPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isOnayliUye } = useAuth();
  const [haber, setHaber] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadHaber();
  }, [slug]);

  const loadHaber = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await haberService.tekHaber(slug);
      setHaber(response.haber);
    } catch (err) {
      setError(err.response?.data?.message || 'Haber yuklenirken bir hata olustu');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    try {
      return format(new Date(date), 'dd MMMM yyyy, HH:mm', { locale: tr });
    } catch {
      return '';
    }
  };

  const getResimUrl = () => {
    if (haber?.kapakResmi && haber.kapakResmi !== 'varsayilan-haber-resmi.jpg') {
      return `http://localhost:5000${haber.kapakResmi}`;
    }
    return `https://picsum.photos/seed/${haber?._id}/1200/600`;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress sx={{ color: '#6366f1' }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ borderRadius: 2, mb: 2 }}>{error}</Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          variant="outlined"
          sx={{ borderRadius: 2 }}
        >
          Geri Don
        </Button>
      </Container>
    );
  }

  if (!haber) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="info" sx={{ borderRadius: 2 }}>Haber bulunamadi</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Breadcrumb */}
        <Breadcrumbs sx={{ mb: 3 }}>
          <Link
            component="button"
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}
            onClick={() => navigate('/')}
          >
            <HomeIcon sx={{ fontSize: 18 }} />
            Anasayfa
          </Link>
          {haber.haberAlani && (
            <Link
              component="button"
              underline="hover"
              sx={{ color: 'text.secondary' }}
              onClick={() => navigate(`/?kategori=${haber.haberAlani._id}`)}
            >
              {haber.haberAlani.ad}
            </Link>
          )}
          <Typography color="text.primary" sx={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {haber.baslik}
          </Typography>
        </Breadcrumbs>

        <Grid container spacing={4}>
          {/* Sol Sidebar */}
          <Grid item xs={12} lg={2.5} sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Box sx={{ position: 'sticky', top: 24 }}>
              <LeftSidebar />
            </Box>
          </Grid>

          {/* Ana Icerik */}
          <Grid item xs={12} lg={7}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider'
              }}
            >
              {/* Kapak Resmi */}
              <Box sx={{ position: 'relative' }}>
                <Box
                  component="img"
                  src={getResimUrl()}
                  alt={haber.baslik}
                  sx={{
                    width: '100%',
                    height: { xs: 250, md: 400 },
                    objectFit: 'cover'
                  }}
                />
                {/* Gradient overlay */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)'
                  }}
                />
                {/* Kategori badge */}
                <Box sx={{ position: 'absolute', top: 20, left: 20, display: 'flex', gap: 1 }}>
                  {haber.haberAlani && (
                    <Chip
                      label={haber.haberAlani.ad}
                      sx={{
                        bgcolor: '#6366f1',
                        color: 'white',
                        fontWeight: 600,
                        boxShadow: '0 2px 8px rgba(99, 102, 241, 0.4)'
                      }}
                    />
                  )}
                  {haber.haberTipi === 'sadece_uyelere' && (
                    <Chip
                      icon={<LockIcon sx={{ color: '#92400e !important' }} />}
                      label="Uyelere Ozel"
                      sx={{
                        bgcolor: '#fbbf24',
                        color: '#92400e',
                        fontWeight: 600
                      }}
                    />
                  )}
                </Box>
              </Box>

              {/* Icerik */}
              <Box sx={{ p: { xs: 3, md: 4 } }}>
                {/* Baslik */}
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    mb: 3,
                    lineHeight: 1.3,
                    color: '#1e293b'
                  }}
                >
                  {haber.baslik}
                </Typography>

                {/* Meta bilgiler */}
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 3,
                    mb: 4,
                    pb: 3,
                    borderBottom: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  {/* Yazar */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar
                      sx={{
                        width: 44,
                        height: 44,
                        bgcolor: '#6366f1',
                        fontWeight: 600
                      }}
                    >
                      {haber.yazar?.ad?.charAt(0)}{haber.yazar?.soyad?.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {haber.yazar?.ad} {haber.yazar?.soyad}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Yazar
                      </Typography>
                    </Box>
                  </Box>

                  {/* Tarih */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTimeIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(haber.yayinTarihi)}
                    </Typography>
                  </Box>

                  {/* Goruntulenme */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <VisibilityIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                    <Typography variant="body2" color="text.secondary">
                      {haber.goruntulemeSayisi || 0} goruntulenme
                    </Typography>
                  </Box>

                  {/* Paylas butonlari */}
                  <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                    <Button
                      size="small"
                      startIcon={<ShareIcon />}
                      sx={{ borderRadius: 2, color: 'text.secondary' }}
                    >
                      Paylas
                    </Button>
                    <Button
                      size="small"
                      startIcon={<BookmarkBorderIcon />}
                      sx={{ borderRadius: 2, color: 'text.secondary' }}
                    >
                      Kaydet
                    </Button>
                  </Box>
                </Box>

                {/* Ozet */}
                <Typography
                  variant="h6"
                  sx={{
                    fontStyle: 'italic',
                    color: '#475569',
                    mb: 4,
                    lineHeight: 1.7,
                    borderLeft: '4px solid #6366f1',
                    pl: 3,
                    py: 1
                  }}
                >
                  {haber.ozet}
                </Typography>

                {/* Ana icerik */}
                <Typography
                  variant="body1"
                  sx={{
                    whiteSpace: 'pre-line',
                    lineHeight: 2,
                    color: '#334155',
                    fontSize: '1.1rem',
                    '& p': { mb: 2 }
                  }}
                >
                  {haber.icerik}
                </Typography>

                {/* Etiketler */}
                {haber.etiketler && haber.etiketler.length > 0 && (
                  <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                      Etiketler
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {haber.etiketler.map((etiket, index) => (
                        <Chip
                          key={index}
                          label={etiket}
                          size="small"
                          clickable
                          sx={{
                            bgcolor: '#f1f5f9',
                            color: '#475569',
                            fontWeight: 500,
                            '&:hover': {
                              bgcolor: '#6366f1',
                              color: 'white'
                            }
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                )}
              </Box>
            </Paper>

            {/* Geri Don butonu */}
            <Box sx={{ mt: 3 }}>
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/')}
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  px: 3,
                  borderColor: '#6366f1',
                  color: '#6366f1',
                  '&:hover': {
                    bgcolor: '#6366f1',
                    color: 'white',
                    borderColor: '#6366f1'
                  }
                }}
              >
                Tum Haberlere Don
              </Button>
            </Box>
          </Grid>

          {/* Sag Sidebar */}
          <Grid item xs={12} lg={2.5} sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Box sx={{ position: 'sticky', top: 24 }}>
              <RightSidebar />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HaberDetayPage;
