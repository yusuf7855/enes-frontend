import { AppBar, Toolbar, Typography, Button, Box, IconButton, Menu, MenuItem, Chip } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import NewspaperIcon from '@mui/icons-material/Newspaper';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, isAlanYoneticisi, cikis } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCikis = () => {
    cikis();
    handleClose();
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <NewspaperIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}>
          Haber Sitesi
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button color="inherit" component={Link} to="/">
            Ana Sayfa
          </Button>

          {isAuthenticated() ? (
            <>
              {isAlanYoneticisi() && (
                <Button color="inherit" component={Link} to="/dashboard">
                  Dashboard
                </Button>
              )}

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip 
                  label={user?.rol?.replace('_', ' ').toUpperCase()} 
                  size="small" 
                  color="secondary"
                />
                <IconButton
                  size="large"
                  onClick={handleMenu}
                  color="inherit"
                >
                  <AccountCircle />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  <MenuItem disabled>
                    {user?.ad} {user?.soyad}
                  </MenuItem>
                  <MenuItem onClick={() => { handleClose(); navigate('/profil'); }}>
                    Profilim
                  </MenuItem>
                  {isAlanYoneticisi() && (
                    <MenuItem onClick={() => { handleClose(); navigate('/benim-haberlerim'); }}>
                      Haberlerim
                    </MenuItem>
                  )}
                  {isAdmin() && (
                    <>
                      <MenuItem onClick={() => { handleClose(); navigate('/kullanicilar'); }}>
                        Kullanıcılar
                      </MenuItem>
                      <MenuItem onClick={() => { handleClose(); navigate('/haber-alanlari'); }}>
                        Haber Alanları
                      </MenuItem>
                    </>
                  )}
                  <MenuItem onClick={handleCikis}>Çıkış</MenuItem>
                </Menu>
              </Box>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/giris">
                Giriş
              </Button>
              <Button variant="outlined" color="inherit" component={Link} to="/kayit">
                Kayıt Ol
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;