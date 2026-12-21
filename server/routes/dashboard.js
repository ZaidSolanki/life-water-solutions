const express = require('express');
const Booking = require('../models/Booking');
const AmcCustomer = require('../models/AmcCustomer');
const ServiceItem = require('../models/ServiceItem');
const Review = require('../models/Review');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/stats', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalBookings,
      pendingBookings,
      activeAmcCustomers,
      completedToday,
      revenueAggregate,
      activeAmcRevenueAggregate,
      recentBookings
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: { $in: ['Pending', 'Confirmed', 'Assigned'] } }),
      AmcCustomer.countDocuments({ status: 'Active' }),
      Booking.countDocuments({ 
        status: 'Completed', 
        updatedAt: { $gte: today, $lt: tomorrow } 
      }),
      Booking.aggregate([
        { $match: { status: 'Completed' } },
        {
          $group: {
            _id: null,
            total: {
              $sum: {
                $convert: {
                  input: '$finalAmount',
                  to: 'double',
                  onError: 0,
                  onNull: 0
                }
              }
            }
          }
        }
      ]),
      AmcCustomer.aggregate([
        { $match: { status: 'Active' } },
        {
          $group: {
            _id: null,
            total: {
              $sum: {
                $convert: {
                  input: '$amountPaid',
                  to: 'double',
                  onError: 0,
                  onNull: 0
                }
              }
            }
          }
        }
      ]),
      Booking.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('bookingCode customerName phone serviceType status createdAt finalAmount')
    ]);

    const revenue = revenueAggregate.length > 0 ? revenueAggregate[0].total : 0;
    const activeAmcRevenue = activeAmcRevenueAggregate.length > 0 ? activeAmcRevenueAggregate[0].total : 0;

    const statusDistribution = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const monthlyBookings = await Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 5)) }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      stats: {
        totalBookings,
        pendingBookings,
        pendingCount: pendingBookings,
        completedToday,
        activeAmcCustomers,
        activeAmcCount: activeAmcCustomers,
        totalRevenue: revenue,
        activeAmcRevenue,
        statusDistribution,
        monthlyBookings,
        recentBookings
      },
      recentBookings,
      statusDistribution,
      monthlyBookings
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;