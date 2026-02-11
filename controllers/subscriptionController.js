import Property from '../models/Property.js';

// @desc    Get all subscriptions
// @route   GET /api/super-admin/subscriptions
// @access  Private/SuperAdmin
export const getSubscriptions = async (req, res) => {
  try {
    // Fetch all properties to derive subscription data
    const properties = await Property.find({}).sort({ createdAt: -1 });

    // Map properties to subscription format
    const subscriptions = properties.map((property) => ({
      _id: property._id,
      propertyName: property.name,
      propertyId: property._id,
      plan: property.type === 'Hotel' ? 'enterprise' : 'standard', // Example mapping
      status: property.status || 'active',
      revenue: property.revenue || 0,
      startDate: property.createdAt,
      endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), // Mock 1 year validity
    }));

    res.status(200).json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
