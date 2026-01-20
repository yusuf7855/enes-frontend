import { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Paper, 
  Typography, 
  Box,
  Button,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import PeopleIcon from '@mui/icons-material/People';
import CategoryIcon from '@mui/icons-material/Category';
import AddIcon from '@mui/icons-material/Add';
import ListIcon from '@mui/icons-material/List';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, isAdmin, isAlanYoneticisi } = useAuth();

  const adminMenuItems = [
    {
      title: 'Kullanıcı Yönetimi',
      description: 'Kullanıcıları yönet, onay bekleyen üyelikleri görüntüle',
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: '#2196f3',
      actions: [
        { label: 'Kullanıcılar', path: '/kullanicilar' },
        { label: 'Bekleyen Onaylar', path: '/bekleyen-onaylar' }
      ]
    },
    {
      title: 'Haber Alanları',
      description: 'Haber alanlarını ekle, düzenle ve yönet',
      icon: <CategoryIcon sx={{ fontSize: 40 }} />,
      color: '#4caf50',
      actions: [
        { label: 'Alan Listesi', path: '/haber-alanlari' },
        { label: 'Yeni Alan Ekle', path: '/haber-alani-olustur' }
      ]
    },
    {
      title: 'Haberler',
      description: 'Tüm haberleri görüntüle ve yönet',
      icon: <NewspaperIcon sx={{ fontSize: 40 }} />,
      color: '#ff9800',
      actions: [
        { label: 'Tüm Haberler', path: '/tum-haberler' },
        { label: 'Yeni Haber Ekle', path: '/haber-olustur' }
      ]
    }
  ];

  const alanYoneticisiMenuItems = [
    {
      title: 'Haberlerim',
      description: 'Yazdığınız haberleri görüntüleyin ve düzenleyin',
      icon: <NewspaperIcon sx={{ fontSize: 40 }} />,
      color: '#ff9800',
      actions: [
        { label: 'Haberlerim', path: '/benim-haberlerim' },
        { label: 'Yeni Haber Ekle', path: '/haber-olustur' }
      ]
    },
    {
      title: 'Alanlarım',
      description: 'Yönettiğiniz haber alanlarını görüntüleyin',
      icon: <CategoryIcon sx={{ fontSize: 40 }} />,
      color: '#4caf50',
      actions: [
        { label: 'Alanlarım', path: '/benim-alanlarim' }
      ]
    }
  ];

  const menuItems = isAdmin() ? adminMenuItems : alanYoneticisiMenuItems;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 1 }}>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Hoş geldiniz, {user?.ad} {user?.soyad}
      </Typography>

      <Grid container spacing={3}>
        {menuItems.map((item, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: 2,
                    color: item.color
                  }}
                >
                  {item.icon}
                  <Typography variant="h6" sx={{ ml: 2, fontWeight: 'bold' }}>
                    {item.title}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ flexDirection: 'column', alignItems: 'stretch', p: 2, pt: 0 }}>
                {item.actions.map((action, idx) => (
                  <Button
                    key={idx}
                    variant={idx === 0 ? 'contained' : 'outlined'}
                    fullWidth
                    onClick={() => navigate(action.path)}
                    sx={{ mb: idx === item.actions.length - 1 ? 0 : 1 }}
                  >
                    {action.label}
                  </Button>
                ))}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Hızlı Erişim */}
      <Paper sx={{ mt: 4, p: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
          Hızlı Erişim
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 2 }}>
          <Button 
            variant="outlined" 
            startIcon={<AddIcon />}
            onClick={() => navigate('/haber-olustur')}
          >
            Yeni Haber Ekle
          </Button>
          <Button 
            variant="outlined" 
            startIcon={<ListIcon />}
            onClick={() => navigate('/benim-haberlerim')}
          >
            Haberlerim
          </Button>
          {isAdmin() && (
            <>
              <Button 
                variant="outlined" 
                startIcon={<PeopleIcon />}
                onClick={() => navigate('/bekleyen-onaylar')}
              >
                Bekleyen Onaylar
              </Button>
              <Button 
                variant="outlined" 
                startIcon={<CategoryIcon />}
                onClick={() => navigate('/haber-alanlari')}
              >
                Haber Alanları
              </Button>
            </>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default DashboardPage;