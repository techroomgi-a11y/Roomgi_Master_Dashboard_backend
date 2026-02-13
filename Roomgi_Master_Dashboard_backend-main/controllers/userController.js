import User from '../models/User.js';

// @desc    Create a new user
// @route   POST /api/super-admin/users
// @access  Private/SuperAdmin
export const createUser = async (req, res) => {
  try {
    const { name, email, phone, role, assignedProperty } = req.body;

    // Basic Validation
    if (!name || !email || !phone || !role) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      phone,
      role,
      assignedProperty,
      status: 'active', // Default status
    });

    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        message: 'User created successfully',
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '', role } = req.query;

    const query = {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ],
    };

    if (role) {
      query.role = role;
    }

    const users = await User.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await User.countDocuments(query);

    res.status(200).json({
      users,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page),
      totalUsers: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Block a user
// @route   PATCH /api/super-admin/users/:id/block
// @access  Private/SuperAdmin
export const blockUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = 'blocked';
    await user.save();

    res.status(200).json({ message: 'User blocked successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unblock a user
// @route   PATCH /api/super-admin/users/:id/unblock
// @access  Private/SuperAdmin
export const unblockUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = 'active';
    await user.save();

    res.status(200).json({ message: 'User unblocked successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Suspend a user
// @route   PATCH /api/super-admin/users/:id/suspend
// @access  Private/SuperAdmin
export const suspendUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = 'suspended';
    await user.save();

    res.status(200).json({ message: 'User suspended successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unsuspend a user
// @route   PATCH /api/super-admin/users/:id/unsuspend
// @access  Private/SuperAdmin
export const unsuspendUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = 'active';
    await user.save();

    res.status(200).json({ message: 'User unsuspended successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Get all property owners
// @route   GET /api/super-admin/users/owners
// @access  Private/SuperAdmin
export const getPropertyOwners = async (req, res) => {
  try {
    const owners = await User.find({ role: 'owner' }).select('name email phone assignedProperty status');
    res.status(200).json(owners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
