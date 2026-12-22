import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { authAPI } from '../services/api';
import { Eye, EyeOff, Loader2, Lock, Mail, CheckCircle, AlertCircle } from 'lucide-react';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login({ email, password });
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem('adminUser', JSON.stringify(response.data.admin));
      navigate('/admin');
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) {
        setError('Invalid email or password');
      } else {
        setError('Server unavailable. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-20 pb-16 flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/admin" className="inline-flex items-center gap-3 mb-6">
              <svg className="w-10 h-10" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="55" fill="#0E3A5D" />
                <path d="M60 25 C45 25 35 35 35 50 C35 65 45 75 60 95 C75 75 85 65 85 50 C85 35 75 25 60 25 Z" fill="#5BC0DE" opacity="0.2" />
                <path d="M60 32 C48 32 40 40 40 52 C40 64 48 72 60 88 C72 72 80 64 80 52 C80 40 72 32 60 32 Z" fill="#5BC0DE" opacity="0.4" />
                <path d="M60 38 C51 38 45 44 45 53 C45 62 51 68 60 80 C69 68 75 62 75 53 C75 44 69 38 60 38 Z" fill="#5BC0DE" />
                <path d="M50 55 Q55 50 60 55 Q65 50 70 55" stroke="#0E3A5D" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
                <path d="M48 62 Q55 57 60 62 Q65 57 72 62" stroke="#0E3A5D" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
                <circle cx="60" cy="60" r="8" fill="#0E3A5D" opacity="0.9" />
              </svg>
              <span className="font-display font-bold text-2xl text-primary">Admin Panel</span>
            </Link>
            <h1 className="font-display font-bold text-3xl text-primary mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to manage bookings, AMC customers, and catalog</p>
          </div>

          <div className="card p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3" role="alert">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <p className="text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className="input-field pl-10"
                    placeholder="admin@lifewatersolution.com"
                    autoComplete="email"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    className="input-field pl-10 pr-10"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="text-right mt-2">
                <Link
                  to="/admin/forgot-password"
                  className="text-sm text-accent hover:underline font-medium"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3 disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link to="/" className="text-accent hover:underline text-sm">
                ← Back to Website
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminLogin;