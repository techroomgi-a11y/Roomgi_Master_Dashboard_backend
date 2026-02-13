import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true,
  },
  plan: {
    type: String,
    enum: ['trial', 'pro', 'enterprise'],
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'canceled'],
    default: 'active',
  },
  revenue: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Subscription', subscriptionSchema);
