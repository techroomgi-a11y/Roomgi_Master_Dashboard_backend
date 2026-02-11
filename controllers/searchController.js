import User from '../models/User.js';
import Property from '../models/Property.js';
import Payment from '../models/Payment.js';

// @desc    Global search
// @route   GET /api/super-admin/search
// @access  Private/SuperAdmin
export const globalSearch = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(200).json({ users: [], properties: [], payments: [] });
    }

    const searchRegex = new RegExp(query, 'i');

    const [users, properties, payments] = await Promise.all([
      User.find({
        $or: [{ name: searchRegex }, { email: searchRegex }],
      })
        .select('name email role status')
        .limit(5),

      Property.find({
        $or: [{ name: searchRegex }, { city: searchRegex }],
      })
        .select('name city type status')
        .limit(5),

      Payment.find({
        transactionId: searchRegex,
      })
        .select('transactionId amount status propertyId')
        .limit(5),
    ]);

    res.status(200).json({ users, properties, payments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
