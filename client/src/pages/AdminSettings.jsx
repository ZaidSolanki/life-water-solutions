import { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { authAPI } from '../services/api';
import { Settings, Shield, Bell, Globe, Lock, Eye, EyeOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Change Password form state
  const [cpLoading, setCpLoading] = useState(false);
  const [cpError, setCpError] = useState('');
  const [cpSuccess, setCpSuccess] = useState(false);
  const [cpCurrentPassword, setCpCurrentPassword] = useState('');
  const [cpNewPassword, setCpNewPassword] = useState('');
  const [cpConfirmPassword, setCpConfirmPassword] = useState('');
  const [cpShowCurrent, setCpShowCurrent] = useState(false);
  const [cpShowNew, setCpShowNew] = useState(false);
  const [cpShowConfirm, setCpShowConfirm] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'business', label: 'Business Info', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setCpError('');
    setCpSuccess(false);

    if (!cpCurrentPassword || !cpNewPassword || !cpConfirmPassword) {
      setCpError('All fields are required');
      return;
    }

    if (cpNewPassword.length < 6) {
      setCpError('New password must be at least 6 characters');
      return;
    }

    if (cpNewPassword !== cpConfirmPassword) {
      setCpError('New password and confirm password do not match');
      return;
    }

    setCpLoading(true);

    try {
      await authAPI.changePassword({
        currentPassword: cpCurrentPassword,
        newPassword: cpNewPassword
      });
      setCpSuccess(true);
      setCpCurrentPassword('');
      setCpNewPassword('');
      setCpConfirmPassword('');
      setTimeout(() => setCpSuccess(false), 4000);
    } catch (err) {
      setCpError(err.response?.data?.message || 'Failed to change password. Please try again.');
    } finally {
      setCpLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="font-display font-bold text-3xl text-primary">Settings</h1>
          <p className="text-gray-600 mt-1">Configure your admin panel and business settings</p>
        </div>

        <div className="card">
          <div className="border-b border-ice-dark">
            <nav className="flex overflow-x-auto" aria-label="Settings tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
                  }`}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {saved && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3" role="alert">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-green-700">Settings saved successfully!</p>
              </div>
            )}

            {activeTab === 'general' && (
              <form onSubmit={handleSave} className="space-y-6">
                <h3 className="font-semibold text-gray-900">General Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Admin Panel Title</label>
                    <input type="text" defaultValue="Life Water Solutions Admin" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Items per Page</label>
                    <select className="input-field">
                      <option value="10">10</option>
                      <option value="20" defaultValue>20</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Default Date Format</label>
                    <select className="input-field">
                      <option value="DD/MM/YYYY" defaultValue>DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
                    <select className="input-field">
                      <option value="Asia/Kolkata" defaultValue>Asia/Kolkata (IST)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>
                <div className="pt-4 border-t border-ice-dark flex justify-end">
                  <button type="submit" disabled={saving} className="btn-primary">
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save General Settings'}
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'notifications' && (
              <form onSubmit={handleSave} className="space-y-6">
                <h3 className="font-semibold text-gray-900">Notification Settings</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">New Booking Email Alerts</p>
                      <p className="text-sm text-gray-500">Send email when new booking is received</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-primary rounded focus:ring-primary" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">WhatsApp Status Updates</p>
                      <p className="text-sm text-gray-500">Enable WhatsApp notifications for status changes</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-primary rounded focus:ring-primary" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">AMC Reminder Notifications</p>
                      <p className="text-sm text-gray-500">Auto-send reminders 30 days before expiry</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-primary rounded focus:ring-primary" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Service Due Reminders</p>
                      <p className="text-sm text-gray-500">Notify customers when filter change is due</p>
                    </div>
                    <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Daily Summary Report</p>
                      <p className="text-sm text-gray-500">Receive daily booking summary via email</p>
                    </div>
                    <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" />
                  </label>
                </div>
                <div className="pt-4 border-t border-ice-dark flex justify-end">
                  <button type="submit" disabled={saving} className="btn-primary">
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Notification Settings'}
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'business' && (
              <form onSubmit={handleSave} className="space-y-6">
                <h3 className="font-semibold text-gray-900">Business Information</h3>
                <p className="text-gray-600">This information is used in receipts, emails, and WhatsApp messages</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                    <input type="text" defaultValue="Life Water Solutions" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
                    <input type="text" defaultValue="RO Installation • Repair • Service • AMC • Purifier Sales" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Primary Phone</label>
                    <input type="tel" defaultValue="+91 81049 76343" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Phone</label>
                    <input type="tel" defaultValue="+91 90826 03924" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" defaultValue="lifewatersolution1@gmail.com" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                    <input type="url" defaultValue="https://www.lifewatersolution.com" className="input-field" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea defaultValue="Shop No. 8, Allahrakhi Commercial Complex, Bail Bazar Circle, Kalyan West, Mumbai – 421301" className="input-field min-h-[100px]" rows={3} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Service Areas (comma separated)</label>
                    <textarea defaultValue="Kalyan West, Kalyan East, Bail Bazar, Khadakpada, Rambaug, Murbad Road, Birla College Road, Shahad, Dombivli, Ulhasnagar, Bhiwandi" className="input-field min-h-[80px]" rows={3} />
                  </div>
                </div>
                <div className="pt-4 border-t border-ice-dark flex justify-end">
                  <button type="submit" disabled={saving} className="btn-primary">
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Business Info'}
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                {cpSuccess && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3" role="alert">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <p className="text-green-700">Password changed successfully!</p>
                  </div>
                )}
                {cpError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3" role="alert">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <p className="text-red-700">{cpError}</p>
                  </div>
                )}
                <form onSubmit={handleChangePassword} className="space-y-6 no-validate">
                  <h3 className="font-semibold text-gray-900">Change Password</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type={cpShowCurrent ? 'text' : 'password'}
                          value={cpCurrentPassword}
                          onChange={(e) => { setCpCurrentPassword(e.target.value); setCpError(''); }}
                          className="input-field pl-10 pr-10"
                          placeholder="••••••••"
                          autoComplete="current-password"
                          required
                          disabled={cpLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setCpShowCurrent(!cpShowCurrent)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          aria-label={cpShowCurrent ? 'Hide password' : 'Show password'}
                        >
                          {cpShowCurrent ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type={cpShowNew ? 'text' : 'password'}
                          value={cpNewPassword}
                          onChange={(e) => { setCpNewPassword(e.target.value); setCpError(''); }}
                          className="input-field pl-10 pr-10"
                          placeholder="••••••••"
                          autoComplete="new-password"
                          required
                          minLength={6}
                          disabled={cpLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setCpShowNew(!cpShowNew)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          aria-label={cpShowNew ? 'Hide password' : 'Show password'}
                        >
                          {cpShowNew ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type={cpShowConfirm ? 'text' : 'password'}
                          value={cpConfirmPassword}
                          onChange={(e) => { setCpConfirmPassword(e.target.value); setCpError(''); }}
                          className="input-field pl-10 pr-10"
                          placeholder="••••••••"
                          autoComplete="new-password"
                          required
                          minLength={6}
                          disabled={cpLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setCpShowConfirm(!cpShowConfirm)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          aria-label={cpShowConfirm ? 'Hide password' : 'Show password'}
                        >
                          {cpShowConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      {cpNewPassword !== cpConfirmPassword && cpNewPassword && cpConfirmPassword && (
                        <p className="text-xs text-red-600 mt-1">Passwords do not match</p>
                      )}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-ice-dark flex justify-end">
                    <button
                      type="submit"
                      disabled={cpLoading || cpNewPassword !== cpConfirmPassword}
                      className="btn-primary"
                    >
                      {cpLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Changing...
                        </span>
                      ) : (
                        'Change Password'
                      )}
                    </button>
                  </div>
                </form>
                <div className="pt-4 border-t border-ice-dark">
                  <h4 className="font-medium text-gray-900 mb-4">Session Settings</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Session Timeout (minutes)</label>
                      <input type="number" defaultValue="60" min="15" max="480" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Max Login Attempts</label>
                      <input type="number" defaultValue="5" min="3" max="10" className="input-field" />
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-ice-dark">
                  <h4 className="font-medium text-gray-900 mb-4">Two-Factor Authentication</h4>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Enable 2FA for Admin Login</p>
                      <p className="text-sm text-gray-500">Require authenticator app code on login</p>
                    </div>
                    <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;