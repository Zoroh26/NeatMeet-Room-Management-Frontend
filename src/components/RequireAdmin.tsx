import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  
  // Debug logging
  console.log('RequireAdmin - Current user:', user);
  console.log('RequireAdmin - User role:', user?.role);
  console.log('RequireAdmin - Is admin?', user?.role === 'admin');
  
  if (!user) {
    console.log('RequireAdmin - No user, redirecting to /');
    return <Navigate to="/" replace />;
  }
  
  if (user.role !== 'admin') {
    console.log('RequireAdmin - User is not admin, redirecting to /');
    return <Navigate to="/" replace />;
  }
  
  console.log('RequireAdmin - User is admin, allowing access');
  return <>{children}</>;
}