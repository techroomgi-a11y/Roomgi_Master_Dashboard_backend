import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Complaint from './models/Complaint.js';
import User from './models/User.js';

dotenv.config();

const verifyData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    const complaint = await Complaint.findOne();
    if (!complaint) {
        console.log('No complaints found.');
        return;
    }

    console.log('Found Complaint:', complaint._id);
    console.log('Complaint userId:', complaint.userId);

    const user = await User.findById(complaint.userId);
    if (user) {
        console.log('✅ User Found:', user.name, user.email);
    } else {
        console.log('❌ User NOT Found for ID:', complaint.userId);
        console.log('Checking if any users exist...');
        const count = await User.countDocuments();
        console.log('Total Users in DB:', count);
        const allUsers = await User.find().limit(3);
        console.log('Sample User IDs:', allUsers.map(u => u._id));
    }

    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

verifyData();
