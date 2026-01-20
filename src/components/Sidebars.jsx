import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
  Skeleton,
  Avatar
} from '@mui/material';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import ScheduleIcon from '@mui/icons-material/Schedule';
import TagIcon from '@mui/icons-material/Tag';
import VisibilityIcon from '@mui/icons-material/Visibility';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { haberService, haberAlaniService } from '../services/haberService';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

// Resim URL helper
const getResimUrl = (haber) => {
  if (haber?.kapakResmi && haber.kapakResmi !== 'varsayilan-haber-resmi.jpg') {
    return `http://localhost:5000${haber.kapakResmi}`;
  }
  return `https://picsum.photos/seed/${haber?._id || 'default'}/100/70`;
};

// Tarih formatla
const formatDate = (date) => {
  try {
    return format(new Date(date), 'dd MMM', { locale: tr });
  } catch {
    return '';
  }
};

// Sidebar başlık komponenti
const SidebarHeader = ({ icon: Icon, title, color = 'primary.main' }) => (
  <Box
    sx={{
      background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
      color: 'white',
      p: 2,
      display: 'flex',
      alignItems: 'center',
      gap: 1.5
    }}
  >
    <Icon sx={{ fontSize: 24 }} />
    <Typography variant="subtitle1" sx={{ fontWeight: 600, letterSpacing: 0.5 }}>
      {title}
    </Typography>
  </Box>
);

// Kategoriler Sidebar
export const KategorilerSidebar = ({ selectedKategori, onKategoriSelect }) => {
  const [kategoriler, setKategoriler] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadKategoriler();
  }, []);

  const loadKategoriler = async () => {
    try {
      const response = await haberAlaniService.tumHaberAlanlari();
      setKategoriler(response.haberAlanlari || []);
    } catch (err) {
      console.error('Kategoriler yüklenemedi:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
      <SidebarHeader icon={FolderOpenIcon} title="Kategoriler" color="#6366f1" />
      <List sx={{ py: 0 }}>
        {loading ? (
          [...Array(5)].map((_, i) => (
            <ListItem key={i} sx={{ py: 1.5 }}>
              <Skeleton variant="text" width="100%" />
            </ListItem>
          ))
        ) : (
          <>
            <ListItem
              button
              selected={!selectedKategori}
              onClick={() => onKategoriSelect?.('')}
              sx={{
                py: 1.5,
                transition: 'all 0.2s',
                '&:hover': { bgcolor: 'action.hover', pl: 3 },
                '&.Mui-selected': { bgcolor: 'primary.lighter', borderLeft: '3px solid', borderColor: 'primary.main' }
              }}
            >
              <ListItemText
                primary="Tüm Haberler"
                primaryTypographyProps={{ fontWeight: !selectedKategori ? 600 : 400 }}
              />
            </ListItem>
            {kategoriler.map((kategori) => (
              <ListItem
                button
                key={kategori._id}
                selected={selectedKategori === kategori._id}
                onClick={() => onKategoriSelect?.(kategori._id)}
                sx={{
                  py: 1.5,
                  transition: 'all 0.2s',
                  '&:hover': { bgcolor: 'action.hover', pl: 3 },
                  '&.Mui-selected': { bgcolor: 'primary.lighter', borderLeft: '3px solid', borderColor: 'primary.main' }
                }}
              >
                <ListItemText
                  primary={kategori.ad}
                  primaryTypographyProps={{ fontWeight: selectedKategori === kategori._id ? 600 : 400 }}
                />
              </ListItem>
            ))}
          </>
        )}
      </List>
    </Paper>
  );
};

// Popüler Haberler Sidebar
export const PopulerHaberlerSidebar = () => {
  const navigate = useNavigate();
  const [haberler, setHaberler] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPopulerHaberler();
  }, []);

  const loadPopulerHaberler = async () => {
    try {
      const response = await haberService.tumHaberler({ limit: 10 });
      const sorted = [...(response.haberler || [])].sort((a, b) =>
        (b.goruntulemeSayisi || 0) - (a.goruntulemeSayisi || 0)
      );
      setHaberler(sorted.slice(0, 5));
    } catch (err) {
      console.error('Popüler haberler yüklenemedi:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
      <SidebarHeader icon={WhatshotIcon} title="En Çok Okunanlar" color="#ef4444" />
      <List sx={{ py: 1 }}>
        {loading ? (
          [...Array(5)].map((_, i) => (
            <ListItem key={i} sx={{ py: 1.5 }}>
              <Skeleton variant="circular" width={32} height={32} sx={{ mr: 2 }} />
              <Skeleton variant="text" width="80%" />
            </ListItem>
          ))
        ) : (
          haberler.map((haber, index) => (
            <ListItem
              button
              key={haber._id}
              onClick={() => navigate(`/haber/${haber.slug}`)}
              sx={{
                py: 1.5,
                transition: 'all 0.2s',
                '&:hover': { bgcolor: 'action.hover', transform: 'translateX(4px)' }
              }}
            >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  mr: 2,
                  bgcolor: index === 0 ? '#fbbf24' : index === 1 ? '#9ca3af' : index === 2 ? '#cd7c2e' : 'grey.300',
                  color: index < 3 ? 'white' : 'text.primary',
                  fontWeight: 700,
                  fontSize: '0.875rem'
                }}
              >
                {index + 1}
              </Avatar>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 500,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    lineHeight: 1.4,
                    mb: 0.5
                  }}
                >
                  {haber.baslik}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <VisibilityIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  <Typography variant="caption" color="text.secondary">
                    {haber.goruntulemeSayisi || 0}
                  </Typography>
                </Box>
              </Box>
            </ListItem>
          ))
        )}
      </List>
    </Paper>
  );
};

// Son Haberler Sidebar
export const SonHaberlerSidebar = () => {
  const navigate = useNavigate();
  const [haberler, setHaberler] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSonHaberler();
  }, []);

  const loadSonHaberler = async () => {
    try {
      const response = await haberService.tumHaberler({ limit: 5 });
      setHaberler(response.haberler || []);
    } catch (err) {
      console.error('Son haberler yüklenemedi:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
      <SidebarHeader icon={ScheduleIcon} title="Son Haberler" color="#10b981" />
      <List sx={{ py: 1 }}>
        {loading ? (
          [...Array(5)].map((_, i) => (
            <ListItem key={i} sx={{ py: 1.5 }}>
              <Skeleton variant="rounded" width={70} height={50} sx={{ mr: 2 }} />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="60%" />
              </Box>
            </ListItem>
          ))
        ) : (
          haberler.map((haber) => (
            <ListItem
              button
              key={haber._id}
              onClick={() => navigate(`/haber/${haber.slug}`)}
              sx={{
                py: 1.5,
                transition: 'all 0.2s',
                '&:hover': { bgcolor: 'action.hover', transform: 'translateX(4px)' }
              }}
            >
              <Box
                component="img"
                src={getResimUrl(haber)}
                alt={haber.baslik}
                sx={{
                  width: 70,
                  height: 50,
                  objectFit: 'cover',
                  borderRadius: 1.5,
                  mr: 2,
                  flexShrink: 0
                }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 500,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    lineHeight: 1.4,
                    mb: 0.5
                  }}
                >
                  {haber.baslik}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatDate(haber.yayinTarihi)}
                </Typography>
              </Box>
            </ListItem>
          ))
        )}
      </List>
    </Paper>
  );
};

// Etiketler Sidebar
export const EtiketlerSidebar = () => {
  const [etiketler, setEtiketler] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEtiketler();
  }, []);

  const loadEtiketler = async () => {
    try {
      const response = await haberService.tumHaberler({ limit: 20 });
      const allTags = [];
      (response.haberler || []).forEach(haber => {
        (haber.etiketler || []).forEach(etiket => {
          if (!allTags.includes(etiket)) {
            allTags.push(etiket);
          }
        });
      });
      setEtiketler(allTags.slice(0, 12));
    } catch (err) {
      console.error('Etiketler yüklenemedi:', err);
    } finally {
      setLoading(false);
    }
  };

  const colors = ['#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#8b5cf6', '#06b6d4'];

  return (
    <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
      <SidebarHeader icon={TagIcon} title="Popüler Etiketler" color="#8b5cf6" />
      <Box sx={{ p: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {loading ? (
          [...Array(8)].map((_, i) => (
            <Skeleton key={i} variant="rounded" width={60 + Math.random() * 40} height={28} />
          ))
        ) : etiketler.length > 0 ? (
          etiketler.map((etiket, index) => (
            <Chip
              key={index}
              label={etiket}
              size="small"
              clickable
              sx={{
                bgcolor: `${colors[index % colors.length]}15`,
                color: colors[index % colors.length],
                fontWeight: 500,
                border: '1px solid',
                borderColor: `${colors[index % colors.length]}30`,
                transition: 'all 0.2s',
                '&:hover': {
                  bgcolor: colors[index % colors.length],
                  color: 'white',
                  transform: 'scale(1.05)'
                }
              }}
            />
          ))
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
            Henüz etiket bulunmuyor
          </Typography>
        )}
      </Box>
    </Paper>
  );
};

// Tüm sol sidebar'ları birleştiren komponent
export const LeftSidebar = ({ selectedKategori, onKategoriSelect }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
    <KategorilerSidebar selectedKategori={selectedKategori} onKategoriSelect={onKategoriSelect} />
    <PopulerHaberlerSidebar />
  </Box>
);

// Tüm sağ sidebar'ları birleştiren komponent
export const RightSidebar = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
    <SonHaberlerSidebar />
    <EtiketlerSidebar />
  </Box>
);
