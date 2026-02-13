import Room from '../models/Room.js';
import Property from '../models/Property.js';

// @desc    Get all rooms (listed rooms)
// @route   GET /api/super-admin/rooms
// @access  Private/SuperAdmin
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate('branch')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Fetched listed and unlisted rooms successfully",
      listedRooms: rooms
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new room
// @route   POST /api/super-admin/rooms
// @access  Private/SuperAdmin
export const createRoom = async (req, res) => {
  try {
    const roomData = req.body;
    
    // Basic validation could go here
    
    const room = await Room.create(roomData);
    
    res.status(201).json({
      success: true,
      message: "Room created successfully",
      room
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
