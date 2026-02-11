import Payment from '../models/Payment.js';

// @desc    Get all payments
// @route   GET /api/super-admin/payments
// @access  Private/SuperAdmin
export const getPayments = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const payments = await Payment.find({})
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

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
