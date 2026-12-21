const express = require('express');
const ServiceItem = require('../models/ServiceItem');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category, active = 'true' } = req.query;
    const filter = {};
    
    if (category) filter.category = category;
    if (active === 'true') filter.isActive = true;

    const items = await ServiceItem.find(filter).sort({ isPopular: -1, createdAt: -1 });

    const grouped = {
      services: items.filter(i => i.category === 'Service'),
      amcPlans: items.filter(i => i.category === 'AMC'),
      products: items.filter(i => i.category === 'Product'),
      spareParts: items.filter(i => i.category === 'SparePart')
    };

    res.json({
      success: true,
      ...grouped,
      all: items
    });
  } catch (error) {
    console.error('Get catalog error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const item = new ServiceItem(req.body);
    await item.save();
    res.status(201).json({ success: true, item });
  } catch (error) {
    console.error('Create catalog item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const item = await ServiceItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ success: true, item });
  } catch (error) {
    console.error('Update catalog item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await ServiceItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete catalog item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;