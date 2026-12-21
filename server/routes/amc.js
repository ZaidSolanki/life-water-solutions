const express = require('express');
const AmcCustomer = require('../models/AmcCustomer');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { customerName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { planName: { $regex: search, $options: 'i' } }
      ];
    }

    const customers = await AmcCustomer.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await AmcCustomer.countDocuments(filter);

    const now = new Date();
    const upcomingReminders = await AmcCustomer.find({
      status: 'Active',
      nextServiceDue: { $lte: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000), $gte: now }
    }).sort({ nextServiceDue: 1 });

    const expiringSoon = await AmcCustomer.find({
      status: 'Active',
      expiryDate: { $lte: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000), $gte: now }
    }).sort({ expiryDate: 1 });

    res.json({
      success: true,
      customers,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
      upcomingReminders,
      expiringSoon
    });
  } catch (error) {
    console.error('Get AMC customers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { startDate, expiryDate, ...rest } = req.body;
    
    const customer = new AmcCustomer({
      ...rest,
      startDate: new Date(startDate),
      expiryDate: new Date(expiryDate),
      nextServiceDue: new Date(startDate)
    });
    
    await customer.save();
    res.status(201).json({ success: true, customer });
  } catch (error) {
    console.error('Create AMC customer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/:id', protect, async (req, res) => {
  try {
    const { startDate, expiryDate, nextServiceDue, ...rest } = req.body;
    
    const updateData = { ...rest };
    if (startDate) updateData.startDate = new Date(startDate);
    if (expiryDate) updateData.expiryDate = new Date(expiryDate);
    if (nextServiceDue) updateData.nextServiceDue = new Date(nextServiceDue);

    const customer = await AmcCustomer.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!customer) {
      return res.status(404).json({ message: 'AMC customer not found' });
    }

    const whatsappMessage = `Hello ${customer.customerName}!%0A%0AYour AMC (${customer.planName}) reminder:%0A${customer.nextServiceDue ? `- Next service due: ${new Date(customer.nextServiceDue).toLocaleDateString()}` : ''}%0A${customer.expiryDate ? `- AMC expires: ${new Date(customer.expiryDate).toLocaleDateString()}` : ''}%0A%0APlease contact Life Water Solutions at +91 8104976343 to schedule.`;
    const whatsappUrl = `https://wa.me/91${customer.phone}?text=${whatsappMessage}`;

    res.json({ 
      success: true, 
      customer,
      whatsappUrl
    });
  } catch (error) {
    console.error('Update AMC customer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;