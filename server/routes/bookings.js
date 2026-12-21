const express = require('express');
const Booking = require('../models/Booking');
const { protect } = require('../middleware/auth');
const { body, query, param } = require('express-validator');

const router = express.Router();

const generateBookingCode = async () => {
  const count = await Booking.countDocuments();
  return `LWS-${1000 + count + 1}`;
};

router.post('/', [
  body('customerName').trim().notEmpty().withMessage('Customer name is required'),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
  body('serviceType').isIn(['Repair', 'Service', 'Installation', 'AMC', 'Product Inquiry']).withMessage('Invalid service type')
], async (req, res) => {
  try {
    const bookingCode = await generateBookingCode();
    const booking = new Booking({
      ...req.body,
      bookingCode
    });
    await booking.save();

    const whatsappMessage = `Hello Life Water Solutions!%0A%0AMy Booking Details:%0A- Booking ID: ${bookingCode}%0A- Name: ${booking.customerName}%0A- Phone: ${booking.phone}%0A- Service: ${booking.serviceType}%0A- Issue: ${booking.issueDescription || 'N/A'}%0A- Preferred Date: ${booking.preferredDate ? new Date(booking.preferredDate).toLocaleDateString() : 'Flexible'}%0A- Preferred Slot: ${booking.preferredSlot}%0A%0APlease confirm my booking.`;
    const whatsappUrl = `https://wa.me/918104976343?text=${whatsappMessage}`;

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking,
      whatsappUrl
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/track', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: 'Please provide booking ID or phone number' });
    }

    const isBookingCode = query.startsWith('LWS-');
    const booking = isBookingCode 
      ? await Booking.findOne({ bookingCode: query.toUpperCase() })
      : await Booking.findOne({ phone: query }).sort({ createdAt: -1 });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const statusFlow = ['Pending', 'Confirmed', 'Assigned', 'In-Progress', 'Completed'];
    const currentIndex = statusFlow.indexOf(booking.status);
    const progress = currentIndex >= 0 ? ((currentIndex + 1) / statusFlow.length) * 100 : 0;

    res.json({
      success: true,
      booking: {
        ...booking.toObject(),
        progress,
        statusFlow: statusFlow.map((status, index) => ({
          status,
          completed: index <= currentIndex,
          current: index === currentIndex
        }))
      }
    });
  } catch (error) {
    console.error('Track booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const filters = [];

    if (status === 'AMC') {
      filters.push({
        $or: [
          { serviceType: { $regex: 'amc|basic care|silver protection|gold comprehensive', $options: 'i' } },
          { issueDescription: { $regex: 'amc|basic care|silver protection|gold comprehensive', $options: 'i' } }
        ]
      });
    } else if (status) {
      filters.push({ status });
    }

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filters.push({
        $or: [
          { customerName: { $regex: escapedSearch, $options: 'i' } },
          { phone: { $regex: escapedSearch, $options: 'i' } },
          { bookingCode: { $regex: escapedSearch, $options: 'i' } }
        ]
      });
    }

    const filter = filters.length === 0
      ? {}
      : filters.length === 1
        ? filters[0]
        : { $and: filters };

    const numericPage = Math.max(1, Number(page) || 1);
    const numericLimit = Math.max(1, Number(limit) || 20);

    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .limit(numericLimit)
      .skip((numericPage - 1) * numericLimit);

    const total = await Booking.countDocuments(filter);

    res.json({
      success: true,
      bookings,
      totalPages: Math.ceil(total / numericLimit),
      currentPage: numericPage,
      total
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    console.error('Get bookings filter:', JSON.stringify({ status, search, page, limit }));
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/:id', protect, async (req, res) => {
  try {
    const { status, technicianName, assignedTechnician, finalAmount, notes, partsReplaced } = req.body;
    
    const updateData = {};
    if (status !== undefined) updateData.status = status;
    if (assignedTechnician !== undefined) {
      updateData.assignedTechnician = assignedTechnician;
      updateData.technicianName = assignedTechnician;
    } else if (technicianName !== undefined) {
      updateData.technicianName = technicianName;
      updateData.assignedTechnician = technicianName;
    }
    if (finalAmount !== undefined) {
      updateData.finalAmount = finalAmount === null || finalAmount === ''
        ? null
        : Number(finalAmount);
    }
    if (notes !== undefined) updateData.notes = notes;
    if (partsReplaced !== undefined) updateData.partsReplaced = partsReplaced;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const whatsappMessage = `Hello ${booking.customerName}!%0A%0AYour booking ${booking.bookingCode} status update:%0A- Status: ${booking.status}%0A${booking.assignedTechnician || booking.technicianName ? `- Technician: ${booking.assignedTechnician || booking.technicianName}` : ''}%0A${booking.finalAmount ? `- Amount: ₹${booking.finalAmount}` : ''}%0A%0AThank you for choosing Life Water Solutions!`;
    const whatsappUrl = `https://wa.me/91${booking.phone}?text=${whatsappMessage}`;

    res.json({
      success: true,
      message: 'Booking updated successfully',
      booking,
      whatsappUrl
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;