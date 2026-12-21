import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';
import { dashboardAPI, bookingAPI, amcAPI } from '../services/api';
import { 
  Calendar, 
  Users, 
  TrendingUp, 
  IndianRupee, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Loader2,
  ArrowRight,
  Package,
  Droplets,
  Wrench,
  Home,
  Award,
  Settings
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, bookingsRes] = await Promise.all([
          dashboardAPI.getStats(),
          bookingAPI.getAll({ limit: 5 })
        ]);
        setStats(statsRes.data.stats);
        setRecentBookings(bookingsRes.data.bookings || []);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    const handleRefresh = () => {
      fetchData();
    };

    window.addEventListener('admin-refresh', handleRefresh);
    return () => window.removeEventListener('admin-refresh', handleRefresh);
  }, []);

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats?.totalBookings || 0,
      icon: Calendar,
      color: 'bg-primary',
      iconColor: 'text-primary',
      bgColor: 'bg-primary/10',
      trend: 'Total recorded',
      trendColor: 'text-gray-500'
    },
    {
      title: 'Pending Requests',
      value: stats?.pendingBookings || 0,
      icon: Clock,
      color: 'bg-yellow-500',
      iconColor: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      trend: 'Awaiting confirmation',
      trendColor: 'text-yellow-600'
    },
    {
      title: 'Active AMC Customers',
      value: stats?.activeAmcCustomers || 0,
      icon: Users,
      color: 'bg-accent',
      iconColor: 'text-accent',
      bgColor: 'bg-accent/10',
      trend: 'Currently active',
      trendColor: 'text-gray-500'
    },
    {
      title: 'Completed Today',
      value: stats?.completedToday || 0,
      icon: CheckCircle,
      color: 'bg-green-500',
      iconColor: 'text-green-500',
      bgColor: 'bg-green-50',
      trend: 'Completed today',
      trendColor: 'text-green-600'
    },
    {
      title: 'Total Revenue',
      value: `₹${(Number(stats?.totalRevenue) || 0).toLocaleString('en-IN')}`,
      icon: IndianRupee,
      color: 'bg-purple-500',
      iconColor: 'text-purple-500',
      bgColor: 'bg-purple-50',
      trend: (Number(stats?.activeAmcRevenue) || 0) > 0
        ? `From completed jobs · +₹${(Number(stats.activeAmcRevenue) || 0).toLocaleString('en-IN')} AMC value`
        : 'From completed jobs',
      trendColor: 'text-gray-500'
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Confirmed': return 'bg-blue-100 text-blue-800';
      case 'Assigned': return 'bg-purple-100 text-purple-800';
      case 'In-Progress': return 'bg-orange-100 text-orange-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getServiceIcon = (type) => {
    switch (type) {
      case 'Repair': return <Wrench className="w-4 h-4" />;
      case 'Service': return <Droplets className="w-4 h-4" />;
      case 'Installation': return <Home className="w-4 h-4" />;
      case 'AMC': return <Award className="w-4 h-4" />;
      case 'Product Inquiry': return <Package className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="h-8 bg-ice rounded w-3/4 mb-4" />
                <div className="h-12 bg-ice rounded w-1/2" />
              </div>
            ))}
          </div>
          <div className="card animate-pulse h-96" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-3xl text-primary">Dashboard</h1>
            <p className="text-gray-600 mt-1">Overview of your business performance</p>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700" role="alert">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="flex flex-col justify-between h-full p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-medium text-slate-600 leading-snug">{card.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{card.value}</p>
                    <p className={`text-sm mt-1 ${card.trendColor}`}>{card.trend}</p>
                  </div>
                  <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${card.bgColor}`}>
                    <Icon className={`w-5 h-5 ${card.iconColor}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <div className="p-6 border-b border-ice-dark flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-primary">Recent Bookings</h2>
              <Link to="/admin/bookings" className="text-sm text-accent hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-ice-dark">
              {recentBookings.length === 0 ? (
                <div className="p-6 text-center text-gray-500">No recent bookings</div>
              ) : (
                recentBookings.map((booking) => (
                  <Link key={booking._id} to={`/admin/bookings/${booking._id}`} className="p-4 hover:bg-ice/50 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        {getServiceIcon(booking.serviceType)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{booking.customerName}</p>
                        <p className="text-sm text-gray-500">{booking.bookingCode} • {booking.phone}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">{new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>

          <div className="card">
            <div className="p-6 border-b border-ice-dark flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-primary">Quick Actions</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/admin/bookings" className="p-4 bg-ice rounded-xl hover:bg-accent/20 transition-colors flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Calendar className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Manage Bookings</p>
                  <p className="text-sm text-gray-500">View, update, assign technicians</p>
                </div>
              </Link>
              <Link to="/admin/amc" className="p-4 bg-ice rounded-xl hover:bg-accent/20 transition-colors flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors">
                  <Users className="w-6 h-6 text-accent group-hover:text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">AMC Customers</p>
                  <p className="text-sm text-gray-500">Track renewals, send reminders</p>
                </div>
              </Link>
              <Link to="/admin/catalog" className="p-4 bg-ice rounded-xl hover:bg-accent/20 transition-colors flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <Package className="w-6 h-6 text-green-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Catalog Manager</p>
                  <p className="text-sm text-gray-500">Services, AMC plans, products</p>
                </div>
              </Link>
              <Link to="/admin/settings" className="p-4 bg-ice rounded-xl hover:bg-accent/20 transition-colors flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-colors">
                  <Settings className="w-6 h-6 text-purple-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Settings</p>
                  <p className="text-sm text-gray-500">Business info, notifications</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;