import Property from '../models/Property.js';
import Payment from '../models/Payment.js';

// @desc    Get analytics data
// @route   GET /api/super-admin/analytics
// @access  Private/SuperAdmin
export const getAnalytics = async (req, res) => {
  try {
    // 1. Revenue Trend (Mocking 6 months history based on current revenue)
    // In a real app, this would aggregate actual Payment records by date.
    // For now, we'll generate data ending with the actual total revenue.
    const propertyStats = await Property.aggregate([
      { $group: { _id: null, totalRevenue: { $sum: "$revenue" } } }
    ]);
    const currentRevenue = propertyStats[0]?.totalRevenue || 0;
    
    const revenueTrend = [
      { name: 'Jan', revenue: currentRevenue * 0.4 },
      { name: 'Feb', revenue: currentRevenue * 0.5 },
      { name: 'Mar', revenue: currentRevenue * 0.45 },
      { name: 'Apr', revenue: currentRevenue * 0.6 },
      { name: 'May', revenue: currentRevenue * 0.8 },
      { name: 'Jun', revenue: currentRevenue },
    ];

    // 2. Property Distribution by Type
    const propertyDistribution = await Property.aggregate([
      { $group: { _id: "$type", value: { $count: {} } } },
      { $project: { name: "$_id", value: 1, _id: 0 } }
    ]);

    // 3. Occupancy Overview (For top properties)
    const occupancyData = await Property.find({})
      .select('name occupiedRooms totalRooms')
      .limit(5)
      .lean();
    
    const occupancyChart = occupancyData.map(p => ({
      name: p.name,
      occupied: p.occupiedRooms,
      total: p.totalRooms,
      rate: p.totalRooms > 0 ? Math.round((p.occupiedRooms / p.totalRooms) * 100) : 0
    }));

    res.status(200).json({
      revenueTrend,
      propertyDistribution,
      occupancyChart
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
