import Property from '../models/Property.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';

// @desc    Get all properties
// @route   GET /api/super-admin/properties
// @access  Private/SuperAdmin
export const getAllProperties = async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '', status } = req.query;

    const query = {
      name: { $regex: search, $options: 'i' },
    };

    if (status) {
      query.status = status;
    }

    const properties = await Property.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Property.countDocuments(query);

    res.status(200).json({
      properties,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page),
      totalProperties: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Block a property
// @route   PATCH /api/super-admin/properties/:id/block
// @access  Private/SuperAdmin
export const blockProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    property.status = 'Blocked'; // Set status to Blocked
    await property.save();

    res.status(200).json({ message: 'Property blocked successfully', property });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new property
// @route   POST /api/super-admin/properties
// @access  Private/SuperAdmin
export const createProperty = async (req, res) => {
  try {
    const { 
      name, owner, address, streetAdress, state, city, pincode, 
      locationName, lat, long, assignedManager,
      totelhotelroom, totalrentalRoom, totalBeds,
      occupiedBeds,
      facilities, 
      // Frontend legacy fields
      totalRooms, revenue, occupiedRooms
    } = req.body;

    // Basic validation
    if (!name) {
       return res.status(400).json({ message: 'Property name is required' });
    }

    // Handle Image Uploads
    let propertyPhotos = [];
    if (req.files && req.files.length > 0) {
        for (const file of req.files) {
            const uploadedImage = await uploadOnCloudinary(file.path);
            if (uploadedImage) {
                propertyPhotos.push(uploadedImage.secure_url);
            }
        }
    }

    // Use default images if no upload
    if (propertyPhotos.length === 0) {
        propertyPhotos = [
            'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=2070&auto=format&fit=crop'
        ];
    }

    const property = await Property.create({
      name,
      owner,
      address,
      streetAdress: streetAdress || address, // Fallback if needed, or just streetAdress
      state,
      city,
      pincode,

      locationName,
      assignedManager: assignedManager || '',
      lat,
      long,
      location: {
        type: 'Point',
        coordinates: [long || 0, lat || 0]
      },
      // Map frontend 'totalRooms' to 'totelhotelroom' if not explicitly provided
      totelhotelroom: totelhotelroom || totalRooms || 0,
      totalrentalRoom: totalrentalRoom || 0,
      totalBeds: totalBeds || 0,
      occupiedBeds: occupiedBeds || 0, // Map occupiedBeds
      occupiedhotelroom: occupiedRooms || 0, // Map occupiedRooms
      rent: revenue || 0, // Map revenue to rent
      status: 'Registered', // Enforce Registered status on creation for verification
      Propertyphoto: propertyPhotos,
      facilities: facilities || []
    });

    res.status(201).json({ message: 'Property created successfully', property });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a property
// @route   PATCH /api/super-admin/properties/:id
// @access  Private/SuperAdmin
export const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      name, city, assignedManager,
      totelhotelroom, totalrentalRoom, totalBeds, 
      occupiedrentalRoom, occupiedhotelroom, occupiedRoom,
      rent, dues, advanced,
      // Frontend legacy fields
      totalRooms, revenue, occupiedRooms
    } = req.body;

    const property = await Property.findById(id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    property.name = name || property.name;
    property.city = city || property.city;
    property.totelhotelroom = totelhotelroom !== undefined ? totelhotelroom : property.totelhotelroom;
    property.totalrentalRoom = totalrentalRoom !== undefined ? totalrentalRoom : property.totalrentalRoom;
    property.totalBeds = totalBeds !== undefined ? totalBeds : property.totalBeds;
    property.occupiedBeds = req.body.occupiedBeds !== undefined ? req.body.occupiedBeds : property.occupiedBeds;
    property.occupiedRentalRoom = occupiedrentalRoom !== undefined ? occupiedrentalRoom : property.occupiedRentalRoom;
    property.occupiedhotelroom = occupiedhotelroom !== undefined ? occupiedhotelroom : property.occupiedhotelroom;
    property.occupiedRoom = occupiedRoom !== undefined ? occupiedRoom : property.occupiedRoom;
    // occupiedRooms and occupiedBeds are no longer in schema
    property.rent = rent !== undefined ? rent : (revenue !== undefined ? revenue : property.rent);
    property.dues = dues !== undefined ? dues : property.dues;
    property.advanced = advanced !== undefined ? advanced : property.advanced;
    property.assignedManager = assignedManager !== undefined ? assignedManager : property.assignedManager;
    property.status = req.body.status !== undefined ? req.body.status : property.status;
    
    // Map legacy 'totalRooms' update if provided
    if (totelhotelroom === undefined && totalRooms !== undefined) {
       property.totelhotelroom = totalRooms;
    }
    // Map legacy 'occupiedRooms' update if provided
    if (occupiedhotelroom === undefined && occupiedRooms !== undefined) {
       property.occupiedhotelroom = occupiedRooms;
    }

    await property.save();

    res.status(200).json({ message: 'Property updated successfully', property });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a property
// @route   DELETE /api/super-admin/properties/:id
// @access  Private/SuperAdmin
export const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    await property.deleteOne();

    res.status(200).json({ message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
