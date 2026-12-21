import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { bookingAPI, whatsappAPI, amcAPI } from '../services/api';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  MessageSquare, 
  Phone, 
  User, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Edit,
  Eye,
  Droplets,
  MapPin,
  Calendar,
  FileText,
  Download,
  X,
  Award,
  Tag
} from 'lucide-react';

const statusOptions = ['All', 'Pending', 'Confirmed', 'Assigned', 'In-Progress', 'Completed', 'Cancelled', 'AMC'];

const amcPlanPrices = {
  'Basic Care': 999,
  'Silver Protection': 2499,
  'Gold Comprehensive': 3999,
};

const amcPlanNames = Object.keys(amcPlanPrices);

const amcPattern = /amc|basic care|silver protection|gold comprehensive/i;

const isAmcEnquiry = (booking) => {
  if (!booking) return false;
  return amcPattern.test(booking.serviceType || '') || amcPattern.test(booking.issueDescription || '');
};

const getAmcPlanFromText = (text) => {
  const lower = (text || '').toLowerCase();
  return amcPlanNames.find((plan) => lower.includes(plan.toLowerCase())) || 'Basic Care';
};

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

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [showAssign, setShowAssign] = useState(false);
  const [assigningId, setAssigningId] = useState(null);
  const [assignLoading, setAssignLoading] = useState(false);
  const [assignForm, setAssignForm] = useState({
    assignedTechnician: '',
    status: 'Pending',
    finalAmount: '',
  });
  const [showConvert, setShowConvert] = useState(false);
  const [convertingBooking, setConvertingBooking] = useState(null);
  const [convertLoading, setConvertLoading] = useState(false);
  const [convertForm, setConvertForm] = useState({
    customerName: '',
    phone: '',
    email: '',
    locality: '',
    purifierBrand: '',
    planName: 'Basic Care',
    startDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    amountPaid: 999,
    address: '',
    notes: '',
  });

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await bookingAPI.getAll({
        status: statusFilter === 'All' ? '' : statusFilter,
        search: search,
        page: currentPage,
        limit: 20
      });
      setBookings(response.data.bookings || []);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();

    const handleRefresh = () => {
      fetchBookings();
    };

    window.addEventListener('admin-refresh', handleRefresh);
    return () => window.removeEventListener('admin-refresh', handleRefresh);
  }, [currentPage, statusFilter, search]);

  const handleDetailUpdate = async (bookingId, data) => {
    setUpdatingId(bookingId);
    try {
      const response = await bookingAPI.update(bookingId, data);
      setBookings(prev => prev.map(b => b._id === bookingId ? response.data.booking : b));
      setSelectedBooking(response.data.booking);
      alert('Booking updated successfully!');
    } catch (err) {
      console.error('Failed to update booking:', err);
      alert('Failed to update booking. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const openAssign = (booking) => {
    setAssigningId(booking._id);
    setAssignForm({
      assignedTechnician: booking.assignedTechnician || booking.technicianName || '',
      status: booking.status || 'Pending',
      finalAmount: booking.finalAmount !== undefined && booking.finalAmount !== null ? String(booking.finalAmount) : '',
    });
    setShowAssign(true);
  };

  const handleAssignSave = async () => {
    if (!assigningId) return;
    setAssignLoading(true);
    try {
      const payload = {
        assignedTechnician: assignForm.assignedTechnician,
        status: assignForm.status,
        finalAmount: assignForm.finalAmount === '' ? undefined : Number(assignForm.finalAmount),
      };
      const response = await bookingAPI.update(assigningId, payload);
      setBookings(prev => prev.map(b => b._id === assigningId ? response.data.booking : b));
      if (selectedBooking?._id === assigningId) setSelectedBooking(response.data.booking);
      setShowAssign(false);
      alert('Booking assigned/updated successfully!');
    } catch (err) {
      console.error('Failed to update booking:', err);
      alert(err.response?.data?.message || 'Failed to update booking. Please try again.');
    } finally {
      setAssignLoading(false);
    }
  };

  const openConvert = (booking) => {
    const planName = getAmcPlanFromText(`${booking.issueDescription || ''} ${booking.serviceType || ''}`);
    setConvertingBooking(booking);
    setConvertForm({
      customerName: booking.customerName || '',
      phone: booking.phone || '',
      email: booking.email || '',
      locality: booking.locality || '',
      purifierBrand: booking.purifierBrand || '',
      planName,
      startDate: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      amountPaid: amcPlanPrices[planName] || 0,
      address: booking.address || '',
      notes: `Converted from booking ${booking.bookingCode}`,
    });
    setShowConvert(true);
  };

  const handleConvertSubmit = async () => {
    if (!convertingBooking || convertLoading) return;
    setConvertLoading(true);
    let customer;
    try {
      const response = await amcAPI.createEnquiry(convertForm);
      customer = response.data.customer;
    } catch (err) {
      console.error('Failed to create AMC customer:', err);
      alert(err.response?.data?.message || 'Failed to create AMC customer. Please try again.');
      setConvertLoading(false);
      return;
    }
    try {
      const existingAmount = Number(convertingBooking.finalAmount || 0);
      const finalAmount = existingAmount > 0 ? existingAmount : Number(convertForm.amountPaid || 0);
      const response = await bookingAPI.update(convertingBooking._id, { status: 'Completed', finalAmount });
      setBookings(prev => prev.map(b => b._id === convertingBooking._id ? response.data.booking : b));
      if (selectedBooking?._id === convertingBooking._id) setSelectedBooking(response.data.booking);
      setShowConvert(false);
      setConvertingBooking(null);
      alert(`AMC customer ${customer.customerName} created and booking ${convertingBooking.bookingCode} marked Completed.`);
    } catch (err) {
      console.error('Failed to update booking status after AMC conversion:', err);
      setShowConvert(false);
      setConvertingBooking(null);
      alert(`AMC customer ${customer.customerName} was created, but the booking status could not be updated. Please update it manually.`);
    } finally {
      setConvertLoading(false);
    }
  };

  const openWhatsApp = (booking) => {
    window.open(whatsappAPI.generateBookingUpdateUrl(booking), '_blank');
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-3xl text-primary">Bookings Management</h1>
            <p className="text-gray-600 mt-1">Manage all service bookings and leads</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">{total} total bookings</span>
          </div>
        </div>

        <div className="card">
          <div className="p-6 border-b border-ice-dark">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  placeholder="Search by name, phone, booking ID..."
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
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Booking ID</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Customer</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Service</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Date/Time</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Technician</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Amount</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ice-dark">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-primary" />
                        <span className="text-gray-500">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : bookings.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-gray-500">No bookings found</td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking._id} className="hover:bg-ice/50 transition-colors">
                      <td className="p-4">
                        <span className="font-mono font-medium text-primary">{booking.bookingCode}</span>
                      </td>
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-gray-900">{booking.customerName}</p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {booking.phone}
                          </p>
                          {booking.locality && (
                            <p className="text-xs text-gray-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {booking.locality}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-ice rounded-lg text-sm text-gray-700">
                          {booking.serviceType}
                        </span>
                        {isAmcEnquiry(booking) && (
                          <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 border border-yellow-200">
                            <Tag className="w-3 h-3" />
                            AMC Enquiry
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-sm text-gray-600">
                        {booking.preferredDate ? new Date(booking.preferredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Flexible'}
                        <br />
                        <span className="text-xs">{booking.preferredSlot}</span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-gray-700">
                        {booking.assignedTechnician || booking.technicianName || (
                          <span className="text-gray-400">Unassigned</span>
                        )}
                      </td>
                      <td className="p-4">
                        {booking.finalAmount ? (
                          <span className="font-semibold text-primary">₹{booking.finalAmount.toLocaleString('en-IN')}</span>
                        ) : (
                          <span className="text-gray-400 text-sm">—</span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setSelectedBooking(booking); setShowDetail(true); }}
                            className="p-2 text-gray-500 hover:text-primary hover:bg-ice rounded-lg transition-colors"
                            aria-label="View details"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => openWhatsApp(booking)}
                            className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            aria-label="WhatsApp customer"
                          >
                            <MessageSquare className="w-5 h-5" />
                          </button>
                          {isAmcEnquiry(booking) && (
                            <button
                              onClick={() => openConvert(booking)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-accent/20 text-primary rounded-lg hover:bg-accent/30 transition-colors"
                              aria-label="Convert booking to AMC customer"
                            >
                              <Award className="w-3.5 h-3.5" />
                              Convert
                            </button>
                          )}
                          <button
                            onClick={() => openAssign(booking)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
                            disabled={updatingId === booking._id}
                            aria-label="Edit or assign technician"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            Assign
                          </button>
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

        {showDetail && selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto" onClick={() => setShowDetail(false)} role="dialog" aria-modal="true" aria-labelledby="booking-detail-title">
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-ice-dark flex items-center justify-between sticky top-0 bg-white z-10">
                <h2 id="booking-detail-title" className="font-display font-bold text-xl text-primary">Booking Details: {selectedBooking.bookingCode}</h2>
                <button onClick={() => setShowDetail(false)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-ice rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Booking ID</p>
                    <p className="font-mono font-semibold text-primary text-lg">{selectedBooking.bookingCode}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Status</p>
                    <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedBooking.status)}`}>
                      {selectedBooking.status}
                    </span>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Customer</p>
                    <p className="font-medium text-gray-900">{selectedBooking.customerName}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium text-gray-900">{selectedBooking.phone}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-gray-900">{selectedBooking.email || 'Not provided'}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Locality</p>
                    <p className="font-medium text-gray-900">{selectedBooking.locality || 'Not specified'}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Service Type</p>
                    <p className="font-medium text-gray-900">{selectedBooking.serviceType}</p>
                    {isAmcEnquiry(selectedBooking) && (
                      <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 border border-yellow-200">
                        <Tag className="w-3 h-3" />
                        AMC Enquiry
                      </span>
                    )}
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Brand</p>
                    <p className="font-medium text-gray-900">{selectedBooking.purifierBrand || 'Not specified'}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Preferred Date</p>
                    <p className="font-medium text-gray-900">{selectedBooking.preferredDate ? new Date(selectedBooking.preferredDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) : 'Flexible'}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Preferred Slot</p>
                    <p className="font-medium text-gray-900">{selectedBooking.preferredSlot}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Booked On</p>
                    <p className="font-medium text-gray-900">{new Date(selectedBooking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Technician</p>
                    <p className="font-medium text-gray-900">{selectedBooking.assignedTechnician || selectedBooking.technicianName || 'Not assigned'}</p>
                  </div>
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500">Final Amount</p>
                    <p className="font-semibold text-primary text-lg">{selectedBooking.finalAmount ? `₹${selectedBooking.finalAmount.toLocaleString('en-IN')}` : 'Not set'}</p>
                  </div>
                </div>

                {selectedBooking.issueDescription && (
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Issue Description</p>
                    <p className="text-gray-700">{selectedBooking.issueDescription}</p>
                  </div>
                )}

                {selectedBooking.partsReplaced && selectedBooking.partsReplaced.length > 0 && (
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500 mb-3">Parts Replaced</p>
                    <ul className="space-y-2">
                      {selectedBooking.partsReplaced.map((part, index) => (
                        <li key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <span className="font-medium text-gray-900">{part.name}</span>
                          <span className="text-primary font-semibold">₹{part.price.toLocaleString('en-IN')}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedBooking.notes && (
                  <div className="p-4 bg-ice rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Technician Notes</p>
                    <p className="text-gray-700">{selectedBooking.notes}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-ice-dark flex flex-wrap gap-3">
                  <button
                    onClick={() => openWhatsApp(selectedBooking)}
                    className="btn-secondary flex-1 sm:flex-none"
                  >
                    <MessageSquare className="w-4 h-4 mr-1" /> WhatsApp Status Update
                  </button>
                  <button
                    onClick={() => window.open(whatsappAPI.generateGeneralUrl(`Hello ${selectedBooking.customerName}, your service receipt for booking ${selectedBooking.bookingCode} is ready.`), '_blank')}
                    className="btn-outline flex-1 sm:flex-none"
                  >
                    <FileText className="w-4 h-4 mr-1" /> Generate Receipt
                  </button>
                  {isAmcEnquiry(selectedBooking) && (
                    <button
                      onClick={() => openConvert(selectedBooking)}
                      className="btn-primary flex-1 sm:flex-none"
                    >
                      <Award className="w-4 h-4 mr-1" /> Convert to AMC
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {showAssign && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto" onClick={() => setShowAssign(false)} role="dialog" aria-modal="true" aria-labelledby="assign-modal-title">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h2 id="assign-modal-title" className="font-display font-bold text-xl text-primary">Edit / Assign Technician</h2>
                <button onClick={() => setShowAssign(false)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-ice rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="assign-technician" className="block text-sm font-medium text-gray-700 mb-1">Technician Name</label>
                  <input
                    id="assign-technician"
                    type="text"
                    value={assignForm.assignedTechnician}
                    onChange={(e) => setAssignForm(prev => ({ ...prev, assignedTechnician: e.target.value }))}
                    className="input-field"
                    placeholder="e.g., Rahul Sharma"
                  />
                </div>

                <div>
                  <label htmlFor="assign-status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    id="assign-status"
                    value={assignForm.status}
                    onChange={(e) => setAssignForm(prev => ({ ...prev, status: e.target.value }))}
                    className="input-field"
                  >
                    {['Pending', 'Confirmed', 'Assigned', 'In-Progress', 'Completed', 'Cancelled'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="assign-amount" className="block text-sm font-medium text-gray-700 mb-1">Final Amount (₹)</label>
                  <input
                    id="assign-amount"
                    type="number"
                    min="0"
                    value={assignForm.finalAmount}
                    onChange={(e) => setAssignForm(prev => ({ ...prev, finalAmount: e.target.value }))}
                    className="input-field"
                    placeholder="e.g., 1500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowAssign(false)}
                  className="btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssignSave}
                  disabled={assignLoading}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {assignLoading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </span>
                  ) : (
                    'Save'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {showConvert && convertingBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto" onClick={() => setShowConvert(false)} role="dialog" aria-modal="true" aria-labelledby="convert-amc-title">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-ice-dark flex items-center justify-between sticky top-0 bg-white z-10">
                <div>
                  <h2 id="convert-amc-title" className="font-display font-bold text-xl text-primary">Convert Booking to AMC Customer</h2>
                  <p className="text-sm text-gray-500 mt-1">Booking {convertingBooking.bookingCode} · {convertingBooking.customerName}</p>
                </div>
                <button onClick={() => setShowConvert(false)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-ice rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="convert-name" className="block text-sm font-medium text-gray-700 mb-1">Customer Name *</label>
                    <input id="convert-name" type="text" value={convertForm.customerName} onChange={(e) => setConvertForm(prev => ({ ...prev, customerName: e.target.value }))} className="input-field" required />
                  </div>
                  <div>
                    <label htmlFor="convert-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input id="convert-phone" type="tel" value={convertForm.phone} onChange={(e) => setConvertForm(prev => ({ ...prev, phone: e.target.value }))} className="input-field" maxLength={10} inputMode="numeric" required />
                  </div>
                  <div>
                    <label htmlFor="convert-email" className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                    <input id="convert-email" type="email" value={convertForm.email} onChange={(e) => setConvertForm(prev => ({ ...prev, email: e.target.value }))} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="convert-locality" className="block text-sm font-medium text-gray-700 mb-1">Locality</label>
                    <input id="convert-locality" type="text" value={convertForm.locality} onChange={(e) => setConvertForm(prev => ({ ...prev, locality: e.target.value }))} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="convert-brand" className="block text-sm font-medium text-gray-700 mb-1">Purifier Brand</label>
                    <input id="convert-brand" type="text" value={convertForm.purifierBrand} onChange={(e) => setConvertForm(prev => ({ ...prev, purifierBrand: e.target.value }))} className="input-field" placeholder="Kent, Aquaguard, etc." />
                  </div>
                  <div>
                    <label htmlFor="convert-plan" className="block text-sm font-medium text-gray-700 mb-1">AMC Plan *</label>
                    <select id="convert-plan" value={convertForm.planName} onChange={(e) => {
                      const planName = e.target.value;
                      setConvertForm(prev => ({ ...prev, planName, amountPaid: amcPlanPrices[planName] ?? prev.amountPaid }));
                    }} className="input-field" required>
                      {amcPlanNames.map(plan => (
                        <option key={plan} value={plan}>{plan} (₹{amcPlanPrices[plan].toLocaleString('en-IN')}/yr)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="convert-start" className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                    <input id="convert-start" type="date" value={convertForm.startDate} onChange={(e) => setConvertForm(prev => ({ ...prev, startDate: e.target.value }))} className="input-field" required />
                  </div>
                  <div>
                    <label htmlFor="convert-expiry" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
                    <input id="convert-expiry" type="date" value={convertForm.expiryDate} onChange={(e) => setConvertForm(prev => ({ ...prev, expiryDate: e.target.value }))} className="input-field" required />
                  </div>
                  <div>
                    <label htmlFor="convert-amount" className="block text-sm font-medium text-gray-700 mb-1">Amount Paid (₹) *</label>
                    <input id="convert-amount" type="number" min="0" step="1" value={convertForm.amountPaid} onChange={(e) => setConvertForm(prev => ({ ...prev, amountPaid: e.target.value }))} className="input-field" required />
                  </div>
                </div>

                <div>
                  <label htmlFor="convert-address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <textarea id="convert-address" value={convertForm.address} onChange={(e) => setConvertForm(prev => ({ ...prev, address: e.target.value }))} className="input-field min-h-[80px]" rows={2} />
                </div>

                <div>
                  <label htmlFor="convert-notes" className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea id="convert-notes" value={convertForm.notes} onChange={(e) => setConvertForm(prev => ({ ...prev, notes: e.target.value }))} className="input-field min-h-[60px]" rows={2} />
                </div>

                <div className="p-3 bg-ice rounded-lg text-sm text-gray-600">
                  This will create an active AMC customer and mark booking {convertingBooking.bookingCode} as Completed.
                </div>
              </div>

              <div className="flex justify-end gap-3 p-6 pt-0">
                <button onClick={() => setShowConvert(false)} className="btn-outline" disabled={convertLoading}>
                  Cancel
                </button>
                <button onClick={handleConvertSubmit} disabled={convertLoading} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                  {convertLoading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Converting...
                    </span>
                  ) : (
                    <>
                      <Award className="w-4 h-4 mr-1" />
                      Convert to AMC
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminBookings;