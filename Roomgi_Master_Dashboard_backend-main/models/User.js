import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['tenant', 'owner', 'manager', 'admin', 'super-admin'],
    default: 'tenant',
  },
  phone: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  assignedProperty: {
    type: String, // Storing Property ID as string or Ref if strictly linked
    default: null,
  },
  status: {
    type: String,
    enum: ['active', 'suspended', 'blocked', 'inactive'],
    default: 'active',
  },
  joinDate: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

export default mongoose.model('User', userSchema);
