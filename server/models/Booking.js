const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingCode: {
    type: String,
    unique: true,
    required: true
  },
  customerName: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  locality: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  purifierBrand: {
    type: String,
    trim: true
  },
  serviceType: {
    type: String,
    enum: ['Repair', 'Service', 'Installation', 'AMC', 'Product Inquiry'],
    required: true
  },
  issueDescription: {
    type: String,
    trim: true
  },
  preferredDate: {
    type: Date
  },
  preferredSlot: {
    type: String,
    enum: ['Morning (9AM-12PM)', 'Afternoon (12PM-3PM)', 'Evening (3PM-6PM)', 'Flexible'],
    default: 'Flexible'
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Assigned', 'In-Progress', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  technicianName: {
    type: String,
    trim: true
  },
  assignedTechnician: {
    type: String,
    default: '',
    trim: true
  },
  tdsBefore: {
    type: Number
  },
  tdsAfter: {
    type: Number
  },
  finalAmount: {
    type: Number
  },
  notes: {
    type: String,
    trim: true
  },
  partsReplaced: [{
    name: String,
    price: Number
  }]
}, {
  timestamps: true
});

bookingSchema.index({ phone: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Booking', bookingSchema);