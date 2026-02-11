import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  toPublish: {
    status: { type: Boolean, default: true },
    date: { type: Date, default: Date.now }
  },
  roomNumber: { type: Number, required: true },
  capacity: { type: Number, required: true },
  occupied: { type: Number, default: 0 },
  totalrating: { type: Number, default: 0 },
  ratingcount: { type: Number, default: 0 },
  personalreview: [{ type: String }],
  price: { type: Number, required: true },
  advancedmonth: { type: Number, default: 0 },
  category: { type: String, enum: ['Pg', 'Hotel', 'Apartment'], default: 'Pg' },
  type: { type: String, default: 'Double' },
  vacant: { type: Number, default: 0 },
  
  occupiedRentalRoom: { type: Number, default: 0 },
  occupiedhotelroom: { type: Number, default: 0 },
  
  availabilityStatus: {
    type: String,
    enum: ['Available', 'Full', 'Maintenance'],
    default: 'Available'
  },
  
  city: { type: String },
  
  rules: [{ type: String }],
  notAllowed: [{ type: String }],
  allowedFor: { type: String, enum: ['Boys', 'Girls', 'Family', 'Any'], default: 'Any' },
  
  furnishedType: { type: String, default: 'Semi Furnished' },
  verified: { type: Boolean, default: false },
  
  description: String,
  comment: String,
  
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  
  roomImages: [{ type: String }],
  facilities: [{ type: String }]

}, {
  timestamps: true
});

export default mongoose.model('Room', roomSchema);
