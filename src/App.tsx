import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import LandingPage from './pages/LandingPage';
import Employees from './pages/Employees';
import Rooms from './pages/Rooms';
import LoginPage from './pages/LoginPage';
import RegisterForm from './pages/RegisterPage';
import { AuthProvider } from './context/AuthContext';
import RequireAdmin from './components/RequireAdmin';



const App = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-white text-gray-900">
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path='/login' element={<LoginPage/>}/>
            <Route path='/register' element={
              <RequireAdmin>
                <RegisterForm />
              </RequireAdmin>
            }/>
          </Routes>
        </BrowserRouter>
      </div>
    </AuthProvider>
  );
};

export default App;
