import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { amcAPI, whatsappAPI } from '../services/api';
import { 
  Search, 
  Filter, 
  MessageSquare, 
  Phone, 
  Calendar, 
  AlertCircle, 
  CheckCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Edit,
  Eye,
  Users,
  Award,
  Shield,
  MapPin,
  X,
  Bell,
  FileText
} from 'lucide-react';

const statusOptions = ['All', 'Active', 'Expired', 'Cancelled', 'Pending Renewal'];

const getStatusColor = (status) => {
  switch (status) {
    case 'Active': return 'bg-green-100 text-green-800';
    case 'Expired': return 'bg-red-100 text-red-800';
    case 'Cancelled': return 'bg-gray-100 text-gray-800';
    case 'Pending Renewal': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const AdminAMC = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [upcomingReminders, setUpcomingReminders] = useState([]);
  const [expiringSoon, setExpiringSoon] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    customerName: '',
    phone: '',
    address: '',
    locality: '',
    planName: '',
    purifierBrand: '',
    startDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
    amountPaid: 0,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [customersRes, remindersRes, expiringRes] = await Promise.all([
        amcAPI.getAll({ status: statusFilter === 'All' ? '' : statusFilter, search, page: currentPage, limit: 20 }),
        amcAPI.getAll({ status: 'Active' }),
        amcAPI.getAll({ status: 'Active' })
      ]);
      setCustomers(customersRes.data.customers || []);
      setTotalPages(customersRes.data.totalPages || 1);
      setTotal(customersRes.data.total || 0);

      const now = new Date();
      const ninetyDaysLater = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
      
      const reminders = (remindersRes.data.customers || []).filter(c => 
        c.nextServiceDue && new Date(c.nextServiceDue) <= ninetyDaysLater && new Date(c.nextServiceDue) >= now
      ).sort((a, b) => new Date(a.nextServiceDue) - new Date(b.nextServiceDue));
      
      const expiring = (expiringRes.data.customers || []).filter(c => 
        c.expiryDate && new Date(c.expiryDate) <= ninetyDaysLater && new Date(c.expiryDate) >= now
      ).sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

      setUpcomingReminders(reminders);
      setExpiringSoon(expiring);
    } catch (err) {
      console.error('Failed to fetch AMC data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const handleRefresh = () => {
      fetchData();
    };

    window.addEventListener('admin-refresh', handleRefresh);
    return () => window.removeEventListener('admin-refresh', handleRefresh);
  }, [currentPage, statusFilter, search]);

  const handleStatusUpdate = async (customerId, data) => {
    setUpdatingId(customerId);
    try {
      const response = await amcAPI.update(customerId, data);
      setCustomers(prev => prev.map(c => c._id === customerId ? response.data.customer : c));
      if (selectedCustomer?._id === customerId) {
        setSelectedCustomer(response.data.customer);
      }
      alert('AMC customer updated successfully!');
    } catch (err) {
      console.error('Failed to update AMC customer:', err);
      alert('Failed to update. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    setUpdatingId('new');
    try {
      await amcAPI.create(newCustomer);
      setShowAddModal(false);
      setNewCustomer({
        customerName: '',
        phone: '',
        address: '',
        locality: '',
        planName: '',
        purifierBrand: '',
        startDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
        amountPaid: 0,
      });
      fetchData();
      alert('AMC customer added successfully!');
    } catch (err) {
      console.error('Failed to add AMC customer:', err);
      alert('Failed to add customer. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const openWhatsApp = (customer) => {
    window.open(whatsappAPI.generateAmcReminderUrl(customer), '_blank');
  };

  const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-3xl text-primary">AMC Customers</h1>
            <p className="text-gray-600 mt-1">Manage Annual Maintenance Contract subscribers</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            <Users className="w-4 h-4 mr-1" /> Add AMC Customer
          </button>
        </div>

        {(upcomingReminders.length > 0 || expiringSoon.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingReminders.length > 0 && (
              <div className="card p-4 border-l-4 border-yellow-500 bg-yellow-50">
                <div className="flex items-center gap-2 text-yellow-700 mb-2">
                  <Bell className="w-5 h-5" />
                  <h3 className="font-semibold">Upcoming Service Reminders ({upcomingReminders.length})</h3>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {upcomingReminders.slice(0, 5).map((customer) => (
                    <div key={customer._id} className="flex items-center justify-between p-2 bg-white rounded">
                      <div className="text-sm">
                        <p className="font-medium">{customer.customerName}</p>
                        <p className="text-xs text-gray-500">Due: {new Date(customer.nextServiceDue).toLocaleDateString('en-IN')}</p>
                      </div>
                      <button
                        onClick={() => openWhatsApp(customer)}
                        className="text-xs btn-secondary py-1 px-2"
                      >
                        <MessageSquare className="w-3 h-3 mr-1" /> Remind
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {expiringSoon.length > 0 && (
              <div className="card p-4 border-l-4 border-red-500 bg-red-50">
                <div className="flex items-center gap-2 text-red-700 mb-2">
                  <AlertCircle className="w-5 h-5" />
                  <h3 className="font-semibold">Expiring Soon ({expiringSoon.length})</h3>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {expiringSoon.slice(0, 5).map((customer) => (
                    <div key={customer._id} className="flex items-center justify-between p-2 bg-white rounded">
                      <div className="text-sm">
                        <p className="font-medium">{customer.customerName}</p>
                        <p className="text-xs text-gray-500">Expires: {new Date(customer.expiryDate).toLocaleDateString('en-IN')}</p>
                      </div>
                      <button
                        onClick={() => openWhatsApp(customer)}
                        className="text-xs btn-secondary py-1 px-2"
                      >
                        <MessageSquare className="w-3 h-3 mr-1" /> Remind
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="card">
          <div className="p-6 border-b border-ice-dark">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  placeholder="Search by name, phone, plan..."
                  className="input-field pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                className="input-field w-auto min-w-[180px]"
              >
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead className="bg-ice">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Customer</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Plan</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Period</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Next Service</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Amount</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ice-dark">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-primary" />
                        <span className="text-gray-500">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : customers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">No AMC customers found</td>
                  </tr>
                ) : (
                  customers.map((customer) => (
                    <tr key={customer._id} className="hover:bg-ice/50 transition-colors">
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-gray-900">{customer.customerName}</p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {customer.phone}
                          </p>
                          {customer.locality && (
                            <p className="text-xs text-gray-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {customer.locality}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-ice rounded-lg text-sm text-gray-700">
                          <Award className="w-3 h-3" />
                          {customer.planName}
                        </span>
                        {customer.purifierBrand && (
                          <p className="text-xs text-gray-500 mt-1">{customer.purifierBrand}</p>
                        )}
                      </td>
                      <td className="p-4 text-sm text-gray-600">
                        {new Date(customer.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}<br />
                        <span className="text-xs text-gray-400">to {new Date(customer.expiryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </td>
                      <td className="p-4">
                        {customer.nextServiceDue ? (
                          <>
                            <p className="text-sm text-gray-900">{new Date(customer.nextServiceDue).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                            <p className="text-xs text-gray-500">{customer.servicesCompleted}/{customer.totalServicesIncluded} services done</p>
                          </>
                        ) : (
                          <span className="text-gray-400 text-sm">Not scheduled</span>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                          {customer.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="font-semibold text-primary">{formatCurrency(customer.amountPaid)}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setSelectedCustomer(customer); setShowDetail(true); }}
                            className="p-2 text-gray-500 hover:text-primary hover:bg-ice rounded-lg transition-colors"
                            aria-label="View details"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => openWhatsApp(customer)}
                            className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            aria-label="WhatsApp reminder"
                          >
                            <MessageSquare className="w-5 h-5" />
                          </button>
                          <select
                            value={customer.status}
                            onChange={(e) => handleStatusUpdate(customer._id, { status: e.target.value })}
                            disabled={updatingId === customer._id}
                            className={`p-1.5 text-xs rounded border ${getStatusColor(customer.status)} border-transparent focus:ring-2 focus:ring-primary focus:border-primary`}
                          >
                            {statusOptions.filter(s => s !== 'All').map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="p-4 border-t border-ice-dark flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Page {currentPage} of {totalPages} • {total} total
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1 || loading}
                  className="p-2 text-gray-500 hover:text-primary hover:bg-ice rounded-lg disabled:opacity-50"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages || loading}
                  className="p-2 text-gray-500 hover:text-primary hover:bg-ice rounded-lg disabled:opacity-50"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {showDetail && selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto" onClick={() => setShowDetail(false)} role="dialog" aria-modal="true" aria-labelledby="amc-detail-title">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-ice-dark flex items-center justify-between sticky top-0 bg-white z-10">
                <h2 id="amc-detail-title" className="font-display font-bold text-xl text-primary">AMC Details: {selectedCustomer.customerName}</h2>
                <button onClick={() => setShowDetail(false)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-ice rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Plan</p>
                    <p className="font-semibold text-gray-900 flex items-center gap-1"><Award className="w-4 h-4 text-accent" /> {selectedCustomer.planName}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Status</p>
                    <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedCustomer.status)}`}>
                      {selectedCustomer.status}
                    </span>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Start Date</p>
                    <p className="font-medium text-gray-900">{new Date(selectedCustomer.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Expiry Date</p>
                    <p className="font-medium text-gray-900">{new Date(selectedCustomer.expiryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Next Service Due</p>
                    <p className="font-medium text-gray-900">{selectedCustomer.nextServiceDue ? new Date(selectedCustomer.nextServiceDue).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Not scheduled'}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Services Completed</p>
                    <p className="font-medium text-gray-900">{selectedCustomer.servicesCompleted} / {selectedCustomer.totalServicesIncluded}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Amount Paid</p>
                    <p className="font-semibold text-primary text-lg">{formatCurrency(selectedCustomer.amountPaid)}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Brand</p>
                    <p className="font-medium text-gray-900">{selectedCustomer.purifierBrand || 'Not specified'}</p>
                  </div>
                </div>

                <div className="p-4 bg-ice rounded-xl">
                  <p className="text-sm text-gray-500 mb-1">Address</p>
                  <p className="text-gray-700">{selectedCustomer.address || 'Not provided'}</p>
                  {selectedCustomer.locality && <p className="text-sm text-gray-500">{selectedCustomer.locality}</p>}
                </div>

                {selectedCustomer.filtersReplaced && selectedCustomer.filtersReplaced.length > 0 && (
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500 mb-3">Filters Replaced History</p>
                    <ul className="space-y-2">
                      {selectedCustomer.filtersReplaced.map((filter, index) => (
                        <li key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{filter.filterType}</p>
                            <p className="text-sm text-gray-500">Replaced: {new Date(filter.replacedDate).toLocaleDateString('en-IN')}</p>
                          </div>
                          {filter.nextDueDate && (
                            <span className="text-sm text-accent">Next due: {new Date(filter.nextDueDate).toLocaleDateString('en-IN')}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedCustomer.notes && (
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Notes</p>
                    <p className="text-gray-700">{selectedCustomer.notes}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-ice-dark flex flex-wrap gap-3">
                  <button
                    onClick={() => openWhatsApp(selectedCustomer)}
                    className="btn-secondary flex-1 sm:flex-none"
                  >
                    <MessageSquare className="w-4 h-4 mr-1" /> Send Reminder
                  </button>
                  <button
                    onClick={() => window.open(whatsappAPI.generateGeneralUrl(`Hello ${selectedCustomer.customerName}, your AMC renewal for ${selectedCustomer.planName} is due. Please contact us to renew.`), '_blank')}
                    className="btn-outline flex-1 sm:flex-none"
                  >
                    <FileText className="w-4 h-4 mr-1" /> Renewal Notice
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto" onClick={() => setShowAddModal(false)} role="dialog" aria-modal="true" aria-labelledby="add-amc-title">
            <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-ice-dark flex items-center justify-between sticky top-0 bg-white z-10">
                <h2 id="add-amc-title" className="font-display font-bold text-xl text-primary">Add New AMC Customer</h2>
                <button onClick={() => setShowAddModal(false)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-ice rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleAddCustomer} className="p-6 space-y-4" noValidate>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name *</label>
                  <input type="text" name="customerName" value={newCustomer.customerName} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <input type="tel" name="phone" value={newCustomer.phone} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field" maxLength={10} inputMode="numeric" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Plan Name *</label>
                  <select name="planName" value={newCustomer.planName} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field" required>
                    <option value="">Select plan</option>
                    <option value="Basic Care">Basic Care (₹999/yr)</option>
                    <option value="Silver Protection">Silver Protection (₹2,499/yr)</option>
                    <option value="Gold Comprehensive">Gold Comprehensive (₹3,999/yr)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Purifier Brand</label>
                  <input type="text" name="purifierBrand" value={newCustomer.purifierBrand} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field" placeholder="Kent, Aquaguard, etc." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                    <input type="date" name="startDate" value={newCustomer.startDate} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
                    <input type="date" name="expiryDate" value={newCustomer.expiryDate} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Amount Paid *</label>
                  <input type="number" name="amountPaid" value={newCustomer.amountPaid} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: parseFloat(e.target.value) || 0})} className="input-field" min="0" step="1" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <textarea name="address" value={newCustomer.address} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field min-h-[80px]" rows={2} placeholder="Full address" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Locality</label>
                  <input type="text" name="locality" value={newCustomer.locality} onChange={(e) => setNewCustomer({...newCustomer, [e.target.name]: e.target.value})} className="input-field" placeholder="e.g., Bail Bazar" />
                </div>
                <div className="pt-4 border-t border-ice-dark flex gap-3">
                  <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 btn-outline">Cancel</button>
                  <button type="submit" disabled={updatingId === 'new'} className="flex-1 btn-primary">
                    {updatingId === 'new' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Add Customer'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminAMC;