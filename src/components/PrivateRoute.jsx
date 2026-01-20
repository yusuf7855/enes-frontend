import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CircularProgress, Box } from '@mui/material';

const PrivateRoute = ({ children, requireAdmin = false, requireAlanYoneticisi = false }) => {
  const { user, loading, isAdmin, isAlanYoneticisi } = useAuth();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/giris" />;
  }

  if (requireAdmin && !isAdmin()) {
    return <Navigate to="/" />;
  }

  if (requireAlanYoneticisi && !isAlanYoneticisi()) {
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;