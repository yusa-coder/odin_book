// router/PublicRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to="/feed" replace />;
  return children;
};

export default PublicRoute;