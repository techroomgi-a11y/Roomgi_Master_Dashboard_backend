import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  userId: {
    type: String, // Or mongoose.Schema.Types.ObjectId, ref: 'User'
    required: true,
  },
  userName: {
    type: String,
  },
  propertyId: {
    type: String, // Or mongoose.Schema.Types.ObjectId, ref: 'Property'
    required: true,
  },
  propertyName: {
    type: String,
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['completed', 'pending', 'failed'],
    default: 'pending',
  },
  date: {
    type: Date,
    default: Date.now,
  },
  method: {
    type: String,
    enum: ['upi', 'card', 'netbanking', 'cash'],
    required: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Payment', paymentSchema);
