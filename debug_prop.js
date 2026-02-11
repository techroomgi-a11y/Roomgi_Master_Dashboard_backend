import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Property from './models/Property.js';

dotenv.config();

const debug = async () => {
  try {
    console.log('Connecting to DB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected.');
    
    const property = await Property.findOne().sort({ createdAt: -1 });
    if (!property) {
        console.log('No properties found.');
    } else {
        console.log('Latest Property Data:');
        console.log(JSON.stringify(property, null, 2));
    }
    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

debug();
