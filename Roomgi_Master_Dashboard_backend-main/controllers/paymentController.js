import mongoose from 'mongoose';
import Payment from '../models/Payment.js';
import User from '../models/User.js';
import Property from '../models/Property.js';

// @desc    Get all payments
// @route   GET /api/super-admin/payments
// @access  Private/SuperAdmin
export const getPayments = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const paymentsRaw = await Payment.find({})
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const payments = await Payment.populate(paymentsRaw, [
        { path: 'userId', model: 'User', select: 'name email' },
        { path: 'propertyId', model: 'Property', select: 'name' }
    ]);

    const count = await Payment.countDocuments({});

    res.status(200).json({
      payments,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page),
      totalPayments: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
