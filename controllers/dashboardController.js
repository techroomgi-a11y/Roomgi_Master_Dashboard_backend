import User from '../models/User.js';
import Property from '../models/Property.js';
import Payment from '../models/Payment.js';
import Complaint from '../models/Complaint.js';

// @desc    Get dashboard stats
// @route   GET /api/super-admin/dashboard
// @access  Private/SuperAdmin
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const activeTenants = await User.countDocuments({ role: 'tenant', status: 'active' });
    const propertyOwners = await User.countDocuments({ role: 'owner' });
    const totalProperties = await Property.countDocuments({});
    
    // Calculate total rooms and beds
    const propertyStats = await Property.aggregate([
      {
        $group: {
          _id: null,
          totalRooms: { $sum: { $add: ["$totelhotelroom", "$totalrentalRoom"] } }, 
          occupiedRooms: { $sum: { $add: ["$occupiedhotelroom", "$occupiedRentalRoom"] } },
          totalBeds: { $sum: "$totalBeds" }
        }
      }
    ]);

    const totalRooms = propertyStats[0]?.totalRooms || 0;
    const occupiedRooms = propertyStats[0]?.occupiedRooms || 0;
    const totalBeds = propertyStats[0]?.totalBeds || 0;
    
    // Average occupancy based on rooms
    const avgOccupancy = totalRooms > 0 ? ((occupiedRooms / totalRooms) * 100).toFixed(1) : 0;

    // Monthly revenue (sum of completed payments)
    // Total Revenue from Properties
    const totalRevenueStats = await Property.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$revenue" }
        }
      }
    ]);
    const totalRevenue = totalRevenueStats[0]?.totalRevenue || 0;
    const monthlyRevenue = totalRevenue; // Mapping to match desired output if needed, or just use totalRevenue

    const pendingPaymentsStats = await Payment.aggregate([
      { $match: { status: 'pending' } },
      { $group: { _id: null, totalPending: { $sum: "$amount" } } }
    ]);
    const pendingPayments = pendingPaymentsStats[0]?.totalPending || 0;

    const openComplaints = await Complaint.countDocuments({ status: 'open' });

    res.status(200).json({
      totalUsers,
      activeTenants,
      propertyOwners,
      totalProperties,
      totalRooms,
      totalBeds,
      avgOccupancy,
      avgOccupancy,
      totalRevenue, // Changed from monthlyRevenue
      pendingPayments,
      pendingPayments,
      openComplaints,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get system health
// @route   GET /api/super-admin/system-health
// @access  Private/SuperAdmin
export const getSystemHealth = async (req, res) => {
  try {
    // Mock system health data
    const healthData = {
      apiUptime: 99.9,
      avgResponseTime: 120, // ms
      totalRequests: 15430,
      errorRate: 0.05,
      databaseSize: 45.2, // MB
      activeConnections: 12,
    };
    res.status(200).json(healthData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
