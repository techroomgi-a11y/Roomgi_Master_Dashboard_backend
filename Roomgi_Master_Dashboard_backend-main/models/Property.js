import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      default: [0, 0]
    }
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assignedManager: { type: String }, // Added to support simple manager assignment
  name: { type: String },
  address: { type: String },
  streetAdress: { type: String }, // Match JSON typo
  landmark: { type: String },
  state: { type: String },
  city: { type: String },
  locationName: { type: String },
  pincode: { type: Number },
  lat: { type: Number },
  long: { type: Number },
  
  totelhotelroom: { type: Number, default: 0 },
  occupiedhotelroom: { type: Number, default: 0 },
  totalrentalRoom: { type: Number, default: 0 },
  occupiedRentalRoom: { type: Number, default: 0 },
  totalBeds: { type: Number, default: 0 },
  
  occupiedRoom: [{ type: String }], 
  roomNumbers: [{ type: String }],
  
  advanced: { type: Number, default: 0 },
  dues: { type: Number, default: 0 },
  rent: { type: Number, default: 0 },
  
  facilities: [{ type: String }],
  
  occupiedBeds: { type: Number, default: 0 }, // Added for explicit bed tracking
  
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Blocked', 'Registered'],
    default: 'Registered',
  },
  
  Propertyphoto: [{ type: String }] // Match JSON capitalization
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

propertySchema.index({ location: '2dsphere' });

// Virtuals for frontend compatibility
propertySchema.virtual('totalRooms').get(function() {
  return this.totelhotelroom;
});

propertySchema.virtual('occupiedRooms').get(function() {
  return this.occupiedhotelroom;
});

propertySchema.virtual('revenue').get(function() {
  return this.rent;
});

export default mongoose.model('Property', propertySchema);
