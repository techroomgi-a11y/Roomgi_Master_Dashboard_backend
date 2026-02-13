import mongoose from 'mongoose';
import Complaint from '../models/Complaint.js';
import User from '../models/User.js';
import Property from '../models/Property.js';

// @desc    Get all complaints
// @route   GET /api/super-admin/complaints
// @access  Private/SuperAdmin
export const getComplaints = async (req, res) => {
  try {
    const { page = 1, limit = 20, status = '' } = req.query;

    const query = {};
    if (status) {
      query.status = status;
    }

    const complaintsRaw = await Complaint.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const complaints = await Complaint.populate(complaintsRaw, [
        { path: 'userId', model: 'User', select: 'name email' },
        { path: 'propertyId', model: 'Property', select: 'name' }
    ]);

    const count = await Complaint.countDocuments(query);

    res.status(200).json({
      complaints,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page),
      totalComplaints: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Resolve a complaint
// @route   PATCH /api/super-admin/complaints/:id/resolve
// @access  Private/SuperAdmin
export const resolveComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = 'resolved';
    complaint.resolvedAt = Date.now();
    await complaint.save();

    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
