import { Card, CardContent, CardMedia, Typography, Chip, Box, CardActionArea, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const HaberCard = ({ haber, variant = 'default' }) => {
  const navigate = useNavigate();

  const formatDate = (date) => {
    try {
      return format(new Date(date), 'dd MMM yyyy', { locale: tr });
    } catch {
      return '';
    }
  };

  const getResimUrl = () => {
    if (haber.kapakResmi && haber.kapakResmi !== 'varsayilan-haber-resmi.jpg') {
      return `http://localhost:5000${haber.kapakResmi}`;
    }
    return `https://picsum.photos/seed/${haber._id}/400/250`;
  };

  // Yatay kart versiyonu (featured için)
  if (variant === 'horizontal') {
    return (
      <Card
        sx={{
          display: 'flex',
          borderRadius: 3,
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          border: '1px solid',
          borderColor: 'divider',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
          }
        }}
      >
        <CardActionArea
          onClick={() => navigate(`/haber/${haber.slug}`)}
          sx={{ display: 'flex', alignItems: 'stretch' }}
        >
          <CardMedia
            component="img"
            sx={{ width: 280, minHeight: 200, objectFit: 'cover' }}
            image={getResimUrl()}
            alt={haber.baslik}
          />
          <CardContent sx={{ flex: 1, p: 3 }}>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              {haber.haberAlani && (
                <Chip
                  label={haber.haberAlani.ad}
                  size="small"
                  sx={{
                    bgcolor: '#6366f1',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.7rem'
                  }}
                />
              )}
              {haber.haberTipi === 'sadece_uyelere' && (
                <Chip
                  icon={<LockIcon sx={{ fontSize: 14 }} />}
                  label="Uyelere Ozel"
                  size="small"
                  sx={{ bgcolor: '#fbbf24', color: '#92400e', fontWeight: 600, fontSize: '0.7rem' }}
                />
              )}
            </Box>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 1.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.3
              }}
            >
              {haber.baslik}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mb: 2,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.6
              }}
            >
              {haber.ozet}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar sx={{ width: 28, height: 28, bgcolor: '#6366f1', fontSize: '0.75rem' }}>
                  {haber.yazar?.ad?.charAt(0)}{haber.yazar?.soyad?.charAt(0)}
                </Avatar>
                <Typography variant="caption" color="text.secondary">
                  {haber.yazar?.ad} {haber.yazar?.soyad}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <AccessTimeIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  <Typography variant="caption" color="text.secondary">
                    {formatDate(haber.yayinTarihi)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <VisibilityIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  <Typography variant="caption" color="text.secondary">
                    {haber.goruntulemeSayisi || 0}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </CardActionArea>
      </Card>
    );
  }

  // Varsayilan dikey kart
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        border: '1px solid',
        borderColor: 'divider',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
          '& .card-image': {
            transform: 'scale(1.05)'
          }
        }
      }}
    >
      <CardActionArea
        onClick={() => navigate(`/haber/${haber.slug}`)}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
          <CardMedia
            component="img"
            height="180"
            image={getResimUrl()}
            alt={haber.baslik}
            className="card-image"
            sx={{
              objectFit: 'cover',
              transition: 'transform 0.5s ease'
            }}
          />
          {/* Kategori badge */}
          {haber.haberAlani && (
            <Chip
              label={haber.haberAlani.ad}
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                left: 12,
                bgcolor: '#6366f1',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.7rem',
                boxShadow: '0 2px 8px rgba(99, 102, 241, 0.4)'
              }}
            />
          )}
          {haber.haberTipi === 'sadece_uyelere' && (
            <Chip
              icon={<LockIcon sx={{ fontSize: 12, color: '#92400e' }} />}
              label="Uyelere Ozel"
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                bgcolor: '#fbbf24',
                color: '#92400e',
                fontWeight: 600,
                fontSize: '0.65rem'
              }}
            />
          )}
          {/* Gradient overlay */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)'
            }}
          />
        </Box>

        <CardContent sx={{ flexGrow: 1, p: 2.5, display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              mb: 1,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.4,
              color: 'text.primary'
            }}
          >
            {haber.baslik}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              mb: 2,
              lineHeight: 1.6,
              flexGrow: 1
            }}
          >
            {haber.ozet}
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pt: 2,
              borderTop: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar
                sx={{
                  width: 24,
                  height: 24,
                  bgcolor: '#6366f1',
                  fontSize: '0.65rem',
                  fontWeight: 600
                }}
              >
                {haber.yazar?.ad?.charAt(0)}
              </Avatar>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                {haber.yazar?.ad}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                <AccessTimeIcon sx={{ fontSize: 13, color: 'text.disabled' }} />
                <Typography variant="caption" color="text.secondary">
                  {formatDate(haber.yayinTarihi)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                <VisibilityIcon sx={{ fontSize: 13, color: 'text.disabled' }} />
                <Typography variant="caption" color="text.secondary">
                  {haber.goruntulemeSayisi || 0}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default HaberCard;
