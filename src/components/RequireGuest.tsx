import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const RequireGuest = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const sessionUser = sessionStorage.getItem('currentUser');

  if (user || sessionUser) {
    // Redirect logged-in users to dashboard
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default RequireGuest;
