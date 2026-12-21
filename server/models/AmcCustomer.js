const mongoose = require('mongoose');

const amcCustomerSchema = new mongoose.Schema({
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
  address: {
    type: String,
    trim: true
  },
  locality: {
    type: String,
    trim: true
  },
  planName: {
    type: String,
    required: true,
    trim: true
  },
  purifierBrand: {
    type: String,
    trim: true
  },
  startDate: {
    type: Date,
    required: true
  },
  expiryDate: {
    type: Date,
    required: true
  },
  nextServiceDue: {
    type: Date
  },
  amountPaid: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Expired', 'Cancelled', 'Pending Renewal'],
    default: 'Active'
  },
  servicesCompleted: {
    type: Number,
    default: 0
  },
  totalServicesIncluded: {
    type: Number,
    default: 3
  },
  filtersReplaced: [{
    filterType: String,
    replacedDate: Date,
    nextDueDate: Date
  }],
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

amcCustomerSchema.index({ phone: 1 });
amcCustomerSchema.index({ status: 1 });
amcCustomerSchema.index({ expiryDate: 1 });
amcCustomerSchema.index({ nextServiceDue: 1 });

module.exports = mongoose.model('AmcCustomer', amcCustomerSchema);