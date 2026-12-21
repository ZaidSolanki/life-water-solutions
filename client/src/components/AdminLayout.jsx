import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authAPI } from '../services/api';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Package, 
  Settings, 
  LogOut, 
  ExternalLink,
  User,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle,
  Shield,
  Award,
  Droplets,
  Home,
  Wrench,
  FileText
} from 'lucide-react';
import { jsPDF } from 'jspdf';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [admin, setAdmin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    const user = localStorage.getItem('adminUser');
    if (token && user) {
      setAdmin(JSON.parse(user));
      authAPI.getMe().catch(() => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
      });
    } else {
      navigate('/admin/login');
    }
  }, [navigate]);

  // Auto-refresh every 30 seconds for near real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date().toLocaleTimeString());
      window.dispatchEvent(new Event('admin-refresh'));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/bookings', label: 'Bookings', icon: Calendar },
    { path: '/admin/amc', label: 'AMC Customers', icon: Users },
    { path: '/admin/catalog', label: 'Catalog Manager', icon: Package },
    { path: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  if (!admin) return null;

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-primary-dark transform transition-transform duration-300 lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-white/10">
            <Link to="/admin" className="flex items-center gap-3 shrink-0 whitespace-nowrap">
              <svg className="w-8 h-8 shrink-0" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="55" fill="#0E3A5D" />
                <path d="M60 25 C45 25 35 35 35 50 C35 65 45 75 60 95 C75 75 85 65 85 50 C85 35 75 25 60 25 Z" fill="#5BC0DE" opacity="0.2" />
                <path d="M60 32 C48 32 40 40 40 52 C40 64 48 72 60 88 C72 72 80 64 80 52 C80 40 72 32 60 32 Z" fill="#5BC0DE" opacity="0.4" />
                <path d="M60 38 C51 38 45 44 45 53 C45 62 51 68 60 80 C69 68 75 62 75 53 C75 44 69 38 60 38 Z" fill="#5BC0DE" />
                <path d="M50 55 Q55 50 60 55 Q65 50 70 55" stroke="#0E3A5D" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
                <path d="M48 62 Q55 57 60 62 Q65 57 72 62" stroke="#0E3A5D" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
                <circle cx="60" cy="60" r="8" fill="#0E3A5D" opacity="0.9" />
              </svg>
              <span className="font-display font-bold text-xl text-white shrink-0 whitespace-nowrap">Admin Panel</span>
            </Link>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-white/80 transition-all whitespace-nowrap shrink-0 ${
                    isActive ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0 whitespace-nowrap" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-all whitespace-nowrap shrink-0"
            >
              <LogOut className="w-5 h-5 shrink-0 whitespace-nowrap" />
              Logout
            </button>
            <div className="mt-3 pt-3 border-t border-white/10">
              <p className="text-xs text-white/50 text-center whitespace-nowrap shrink-0">Last refresh: {lastRefresh}</p>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex-1 lg:pl-0 flex flex-col min-h-0">
        <header className="sticky top-0 z-20 bg-white border-b border-ice-dark lg:hidden shrink-0 whitespace-nowrap">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-gray-600 hover:bg-ice rounded-lg shrink-0 whitespace-nowrap"
            >
              <svg className="w-6 h-6 shrink-0 whitespace-nowrap" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
              <div className="hidden lg:flex items-center gap-2">
                <User className="w-5 h-5 shrink-0 whitespace-nowrap" />
                <span className="text-sm font-medium text-gray-900 shrink-0 whitespace-nowrap">{admin?.name || 'Admin'}</span>
              </div>
              <div className="relative shrink-0 whitespace-nowrap">
                <button className="flex items-center gap-2 px-3 py-2 bg-ice rounded-lg text-gray-700 hover:bg-primary hover:text-white transition-colors">
                  <ExternalLink className="w-4 h-4 shrink-0 whitespace-nowrap" />
                  <span className="text-xs font-medium shrink-0 whitespace-nowrap">View Site</span>
                  <ChevronDown className="w-4 h-4 shrink-0 whitespace-nowrap" />
                </button>
              </div>
            </div>
            <div className="w-10 shrink-0 whitespace-nowrap" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 min-h-0">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
