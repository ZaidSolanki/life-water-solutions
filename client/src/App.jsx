import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import AMC from './pages/AMC';
import Products from './pages/Products';
import TrackBooking from './pages/TrackBooking';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminForgotPassword from './pages/AdminForgotPassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookings from './pages/AdminBookings';
import AdminAMC from './pages/AdminAMC';
import AdminCatalog from './pages/AdminCatalog';
import AdminSettings from './pages/AdminSettings';

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  return token ? children : <Navigate to="/admin/login" replace />;
};

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  return token ? <Navigate to="/admin" replace /> : children;
};

const ScrollToBooking = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash !== '#booking') return;

    const timer = setTimeout(() => {
      const element = document.getElementById('booking');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <>
      <ScrollToBooking />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/amc" element={<AMC />} />
      <Route path="/products" element={<Products />} />
      <Route path="/track" element={<TrackBooking />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/admin/login" element={<PublicRoute><AdminLogin /></PublicRoute>} />
      <Route path="/admin/forgot-password" element={<PublicRoute><AdminForgotPassword /></PublicRoute>} />
      <Route
        path="/admin/*"
        element={
          <AdminRoute>
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="amc" element={<AdminAMC />} />
              <Route path="catalog" element={<AdminCatalog />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </AdminRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;