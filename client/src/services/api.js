import axios from 'axios';

const WHATSAPP_NUMBER = '918104976343';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = String(error.config?.url || '').endsWith('/auth/login');

    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.put('/auth/change-password', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.post('/auth/reset-password', data)
};

export const bookingAPI = {
  create: (data) => api.post('/bookings', data),
  track: (query) => api.get('/bookings/track', { params: { query } }),
  getAll: (params) => api.get('/bookings', { params }),
  update: (id, data) => api.patch(`/bookings/${id}`, data),
};

export const catalogAPI = {
  getAll: (params) => api.get('/catalog', { params }),
  create: (data) => api.post('/catalog', data),
  update: (id, data) => api.put(`/catalog/${id}`, data),
  delete: (id) => api.delete(`/catalog/${id}`),
};

export const amcAPI = {
  getAll: (params) => api.get('/amc-customers', { params }),
  create: (data) => api.post('/amc-customers', data),
  createEnquiry: (data) => api.post('/amc', data),
  update: (id, data) => api.patch(`/amc-customers/${id}`, data),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

export const reviewAPI = {
  getAll: (params) => api.get('/reviews', { params }),
  create: (data) => api.post('/reviews', data),
  update: (id, data) => api.patch(`/reviews/${id}`, data),
};

export const whatsappAPI = {
  generateBookingUrl: (booking) => {
    const phone = booking.phone.startsWith('91') ? booking.phone : `91${booking.phone}`;
    const message = encodeURIComponent(
      `Hello Life Water Solutions!\n\nMy Booking Details:\n- Booking ID: ${booking.bookingCode}\n- Name: ${booking.customerName}\n- Phone: ${booking.phone}\n- Service: ${booking.serviceType}\n- Issue: ${booking.issueDescription || 'N/A'}\n- Preferred Date: ${booking.preferredDate ? new Date(booking.preferredDate).toLocaleDateString() : 'Flexible'}\n- Preferred Slot: ${booking.preferredSlot}\n\nPlease confirm my booking.`
    );
    return `https://wa.me/${phone}?text=${message}`;
  },
  generateBookingUpdateUrl: (booking) => {
    const phone = booking.phone.startsWith('91') ? booking.phone : `91${booking.phone}`;
    let message = `Hello ${booking.customerName}!\n\nYour booking ${booking.bookingCode} status update:\n- Status: ${booking.status}`;
    const tech = booking.assignedTechnician || booking.technicianName;
    if (tech) message += `\n- Technician: ${tech}`;
    if (booking.finalAmount) message += `\n- Amount: ₹${booking.finalAmount}`;
    if (booking.tdsBefore && booking.tdsAfter) message += `\n- TDS: ${booking.tdsBefore} → ${booking.tdsAfter} ppm`;
    message += `\n\nThank you for choosing Life Water Solutions!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  },
  generateAmcReminderUrl: (customer) => {
    const phone = customer.phone.startsWith('91') ? customer.phone : `91${customer.phone}`;
    let message = `Hello ${customer.customerName}!\n\nYour AMC (${customer.planName}) reminder:`;
    if (customer.nextServiceDue) message += `\n- Next service due: ${new Date(customer.nextServiceDue).toLocaleDateString()}`;
    if (customer.expiryDate) message += `\n- AMC expires: ${new Date(customer.expiryDate).toLocaleDateString()}`;
    message += `\n\nPlease contact Life Water Solutions at +91 8104976343 to schedule.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  },
  generateGeneralUrl: (text = 'Hello! I am interested in your RO water purifier services.') => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  },
};

export default api;
