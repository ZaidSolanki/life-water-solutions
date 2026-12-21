const mongoose = require('mongoose');

const serviceItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['Service', 'AMC', 'Product', 'SparePart'],
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number
  },
  features: [{
    type: String,
    trim: true
  }],
  warranty: {
    type: String,
    trim: true
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  image: {
    type: String,
    trim: true
  },
  brand: {
    type: String,
    trim: true
  },
  specifications: {
    type: Map,
    of: String
  }
}, {
  timestamps: true
});

serviceItemSchema.index({ category: 1, isActive: 1 });
serviceItemSchema.index({ isPopular: -1, createdAt: -1 });

module.exports = mongoose.model('ServiceItem', serviceItemSchema);