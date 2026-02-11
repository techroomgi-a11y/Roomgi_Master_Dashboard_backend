import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import roomRoutes from './routes/roomRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use('/api/super-admin/users', userRoutes);
app.use('/api/super-admin/properties', propertyRoutes);
app.use('/api/super-admin/payments', paymentRoutes);
app.use('/api/super-admin/complaints', complaintRoutes);
app.use('/api/super-admin/subscriptions', subscriptionRoutes);
app.use('/api/super-admin/analytics', analyticsRoutes);
app.use('/api/super-admin/rooms', roomRoutes);
app.use('/api/super-admin', dashboardRoutes); 

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server failed to start:', error);
    process.exit(1);
  }
};

startServer();
