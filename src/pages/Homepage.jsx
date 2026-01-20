import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  TextField,
  Pagination,
  CircularProgress,
  Alert,
  Paper,
  InputAdornment,
  IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import HaberCard from '../components/HaberCard';
import { LeftSidebar, RightSidebar } from '../components/Sidebars';
import { haberService } from '../services/haberService';

const HomePage = () => {
  const [haberler, setHaberler] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    haberAlani: '',
    arama: '',
    sayfa: 1
  });

  const [pagination, setPagination] = useState({
    toplamSayfa: 1,
    toplamHaber: 0
  });

  useEffect(() => {
    loadHaberler();
  }, [filters]);

  const loadHaberler = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        sayfa: filters.sayfa,
        limit: 9
      };

      if (filters.haberAlani) {
        params.haberAlani = filters.haberAlani;
      }

      if (filters.arama) {
        params.arama = filters.arama;
      }

      const response = await haberService.tumHaberler(params);
      setHaberler(response.haberler || []);
      setPagination({
        toplamSayfa: response.toplamSayfa || 1,
        toplamHaber: response.toplamHaber || 0
      });
    } catch (err) {
      setError('Haberler yuklenirken bir hata olustu');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value,
      sayfa: 1
    }));
  };

  const handlePageChange = (event, value) => {
    setFilters(prev => ({
      ...prev,
      sayfa: value
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
      {/* Hero Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)',
          color: 'white',
          py: 6,
          mb: 4,
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Decorative elements */}
        <Box
          sx={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'rgba(99, 102, 241, 0.1)',
            filter: 'blur(60px)'
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -50,
            left: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.1)',
            filter: 'blur(40px)'
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <NewspaperIcon sx={{ fontSize: 48, color: '#6366f1' }} />
            <Box>
              <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: -1 }}>
                Haber Portalı
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.8, mt: 0.5 }}>
                Guncel haberler, son dakika gelismeleri
              </Typography>
            </Box>
          </Box>

          {/* Arama */}
          <Box sx={{ maxWidth: 600, mt: 4 }}>
            <TextField
              fullWidth
              placeholder="Haberlerde ara..."
              value={filters.arama}
              onChange={(e) => handleFilterChange('arama', e.target.value)}
              sx={{
                bgcolor: 'white',
                borderRadius: 3,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  '& fieldset': { border: 'none' }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                )
              }}
            />
          </Box>
        </Container>
      </Box>

      {/* Ana İcerik */}
      <Container maxWidth="xl" sx={{ pb: 6 }}>
        <Grid container spacing={4}>
          {/* Sol Sidebar */}
          <Grid item xs={12} lg={2.5} sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Box sx={{ position: 'sticky', top: 24 }}>
              <LeftSidebar
                selectedKategori={filters.haberAlani}
                onKategoriSelect={(id) => handleFilterChange('haberAlani', id)}
              />
            </Box>
          </Grid>

          {/* Ana Icerik - Haberler */}
          <Grid item xs={12} lg={7}>
            {/* Sonuc bilgisi */}
            <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                {filters.arama
                  ? `"${filters.arama}" icin sonuclar`
                  : 'Son Haberler'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {pagination.toplamHaber} haber bulundu
              </Typography>
            </Box>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress sx={{ color: '#6366f1' }} />
              </Box>
            ) : error ? (
              <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>
            ) : haberler.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: 6,
                  textAlign: 'center',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider'
                }}
              >
                <NewspaperIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Henuz haber bulunmuyor
                </Typography>
                <Typography variant="body2" color="text.disabled">
                  Daha sonra tekrar kontrol edin
                </Typography>
              </Paper>
            ) : (
              <>
                {/* Haber Grid */}
                <Grid container spacing={3}>
                  {haberler.map((haber) => (
                    <Grid item xs={12} sm={6} md={4} key={haber._id}>
                      <HaberCard haber={haber} />
                    </Grid>
                  ))}
                </Grid>

                {/* Pagination */}
                {pagination.toplamSayfa > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                    <Pagination
                      count={pagination.toplamSayfa}
                      page={filters.sayfa}
                      onChange={handlePageChange}
                      size="large"
                      sx={{
                        '& .MuiPaginationItem-root': {
                          borderRadius: 2,
                          fontWeight: 500,
                          '&.Mui-selected': {
                            bgcolor: '#6366f1',
                            color: 'white',
                            '&:hover': { bgcolor: '#4f46e5' }
                          }
                        }
                      }}
                    />
                  </Box>
                )}
              </>
            )}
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

export default HomePage;
