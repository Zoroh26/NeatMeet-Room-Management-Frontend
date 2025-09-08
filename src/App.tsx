import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import Employees from './pages/Employees';
import Rooms from './pages/Rooms';
import NavBar from './components/NavBar';
import BookingsPage from './pages/booking';
import AdminPage from './pages/AdminPage';
import EmployeePage from './pages/EmployeePage';
import MyBookings from './pages/MyBookings';
import ChangePassword from './pages/ChangePassword';



interface RequireAuthProps {
  children: React.ReactNode;
  roles?: string[];
  allowPasswordChange?: boolean;
}

const RequireAuth: React.FC<RequireAuthProps> = ({ children, roles, allowPasswordChange = false }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check if user needs to change password (but allow access to change password page)
  if (user.isInitialPassword === true && !allowPasswordChange) {
    return <Navigate to="/change-password" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  if (!roles && user.role !== 'employee' && user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// RequireAdmin component - checks if user is admin
const RequireAdmin: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  // Check if user needs to change password
  if (user.isInitialPassword === true) {
    return <Navigate to="/change-password" replace />;
  }
  
  if (user.role !== 'admin') {
    return <Navigate to="/bookings" replace />;
  }
  return <>{children}</>;
};

// RequireGuest component - redirects authenticated users away from login
const RequireGuest: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  if (user) {
    // If user is logged in but needs to change password, redirect to change-password
    if (user.isInitialPassword === true) {
      return <Navigate to="/change-password" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

// Dashboard Route Component - renders different pages based on role
const DashboardRoute: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  // Render different dashboard based on role
  if (user.role === 'admin') {
    return (
      <>
        <NavBar />
        <AdminPage />
      </>
    );
  } else if (user.role === 'employee') {
    return (
      <>
        <NavBar />
        <EmployeePage />
      </>
    );
  }
  
  return <Navigate to="/login" replace />;
};

const App: React.FC = () => {
  
   return (
      <AuthProvider>
         <BrowserRouter>
            <Routes>
               {/* Public Routes - No NavBar */}
               <Route 
                  path="/login" 
                  element={
                     <RequireGuest>
                        <LoginPage />
                     </RequireGuest>
                  } 
               />
               
               {/* Change Password Route - Accessible to all authenticated users */}
               <Route 
                  path="/change-password" 
                  element={
                     <RequireAuth allowPasswordChange={true}>
                        <NavBar />
                        <ChangePassword />
                     </RequireAuth>
                  } 
               />
               
               {/* Root redirect to login for unauthenticated users */}
               <Route 
                  path="/" 
                  element={
                     <RequireGuest>
                        <LoginPage />
                     </RequireGuest>
                  } 
               />
               <Route 
                  path="/my-bookings" 
                  element={
                     <RequireAuth>
                           <NavBar />
                           <MyBookings />
                     </RequireAuth>
                  } 
               />
               {/* Dashboard Route - Role-based rendering */}
               <Route 
                  path="/dashboard" 
                  element={
                     <RequireAuth>
                        <DashboardRoute />
                     </RequireAuth>
                  } 
               />
               
               {/* Admin Only Routes - With NavBar */}
               <Route 
                  path="/employees" 
                  element={
                     <RequireAdmin>
                        <NavBar />
                        <Employees />
                     </RequireAdmin>
                  } 
               />
               
               <Route 
                  path="/rooms" 
                  element={
                     <RequireAdmin>
                        <NavBar />
                        <Rooms />
                     </RequireAdmin>
                  } 
               />
               
               

               {/* Routes for Both Admin and Employee - With NavBar */}
               <Route 
                  path="/bookings" 
                  element={
                     <RequireAuth>
                        <NavBar />
                        <BookingsPage />
                     </RequireAuth>
                  } 
               />

               {/* Legacy admin page route - redirect to dashboard */}
               <Route 
                  path="/adminpage" 
                  element={<Navigate to="/dashboard" replace />} 
               />

               {/* Catch all unknown routes - redirect to login */}
               <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
         </BrowserRouter>
      </AuthProvider>
   );
};

export default App;
