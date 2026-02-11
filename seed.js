import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Property from './models/Property.js';
import Payment from './models/Payment.js';
import Complaint from './models/Complaint.js';
import Subscription from './models/Subscription.js';

dotenv.config();

const users = [
  {
    name: "Rahul Sharma",
    role: "tenant",
    phone: "+91 98765 43210",
    email: "rahul.sharma@example.com",
    assignedProperty: "PROP001",
    status: "active",
    joinDate: "2024-01-15",
  },
  {
    name: "Priya Patel",
    role: "owner",
    phone: "+91 98765 43211",
    email: "priya.patel@example.com",
    status: "active",
    joinDate: "2023-11-20",
  },
  {
    name: "Amit Kumar",
    role: "manager",
    phone: "+91 98765 43212",
    email: "amit.kumar@example.com",
    assignedProperty: "PROP001",
    status: "active",
    joinDate: "2024-02-10",
  },
  {
    name: "Sneha Gupta",
    role: "tenant",
    phone: "+91 98765 43213",
    email: "sneha.gupta@example.com",
    assignedProperty: "PROP002",
    status: "active",
    joinDate: "2024-03-05",
  },
  {
    name: "Vikram Singh",
    role: "owner",
    phone: "+91 98765 43214",
    email: "vikram.singh@example.com",
    status: "suspended",
    joinDate: "2023-10-12",
  },
  {
    name: "Anjali Reddy",
    role: "tenant",
    phone: "+91 98765 43215",
    email: "anjali.reddy@example.com",
    assignedProperty: "PROP003",
    status: "active",
    joinDate: "2024-04-18",
  },
  {
    name: "Rajesh Verma",
    role: "manager",
    phone: "+91 98765 43216",
    email: "rajesh.verma@example.com",
    assignedProperty: "PROP002",
    status: "active",
    joinDate: "2024-01-22",
  },
  {
    name: "Meera Joshi",
    role: "tenant",
    phone: "+91 98765 43217",
    email: "meera.joshi@example.com",
    assignedProperty: "PROP004",
    status: "blocked",
    joinDate: "2023-12-08",
  },
];

const properties = [
  {
    name: "Sunrise PG - Koramangala",
    type: "PG",
    city: "Bangalore",
    totalRooms: 25,
    occupiedRooms: 22,
    assignedManager: "Amit Kumar",
    status: "active",
    revenue: 450000,
  },
  {
    name: "Royal Hotel - Indiranagar",
    type: "Hotel",
    city: "Bangalore",
    totalRooms: 50,
    occupiedRooms: 38,
    assignedManager: "Rajesh Verma",
    status: "active",
    revenue: 820000,
  },
  {
    name: "Student Haven PG - Pune",
    type: "PG",
    city: "Pune",
    totalRooms: 30,
    occupiedRooms: 28,
    assignedManager: "Ravi Menon",
    status: "active",
    revenue: 380000,
  },
  {
    name: "Comfort Inn - Mumbai",
    type: "Hotel",
    city: "Mumbai",
    totalRooms: 40,
    occupiedRooms: 15,
    assignedManager: "Sunil Rao",
    status: "inactive",
    revenue: 290000,
  },
  {
    name: "Elite PG - Whitefield",
    type: "PG",
    city: "Bangalore",
    totalRooms: 20,
    occupiedRooms: 18,
    assignedManager: "Kiran Desai",
    status: "active",
    revenue: 320000,
  },
];

const payments = [
  {
    userId: "USR001", // Should ideally be ObjectId, but keeping string for consistency with schema if not ref
    userName: "Rahul Sharma",
    propertyId: "PROP001",
    propertyName: "Sunrise PG",
    amount: 12000,
    status: "completed",
    date: "2024-12-15",
    method: "upi",
  },
  {
    userId: "USR004",
    userName: "Sneha Gupta",
    propertyId: "PROP002",
    propertyName: "Royal Hotel",
    amount: 25000,
    status: "pending",
    date: "2024-12-18",
    method: "card",
  },
  {
    userId: "USR006",
    userName: "Anjali Reddy",
    propertyId: "PROP003",
    propertyName: "Student Haven PG",
    amount: 10000,
    status: "completed",
    date: "2024-12-14",
    method: "netbanking",
  },
  {
    userId: "USR008",
    userName: "Meera Joshi",
    propertyId: "PROP004",
    propertyName: "Comfort Inn",
    amount: 18000,
    status: "failed",
    date: "2024-12-17",
    method: "card",
  },
];

const subscriptions = [
  {
    propertyId: "PROP001",
    propertyName: "Sunrise PG",
    plan: "pro",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "active",
    revenue: 24000,
  },
  {
    propertyId: "PROP002",
    propertyName: "Royal Hotel",
    plan: "enterprise",
    startDate: "2024-02-01",
    endDate: "2025-01-31",
    status: "active",
    revenue: 60000,
  },
  {
    propertyId: "PROP003",
    propertyName: "Student Haven PG",
    plan: "trial",
    startDate: "2024-11-15",
    endDate: "2024-12-15",
    status: "expired",
    revenue: 0,
  },
];

const complaints = [
  {
    userId: "USR001",
    userName: "Rahul Sharma",
    propertyId: "PROP001",
    propertyName: "Sunrise PG",
    title: "AC not working",
    description: "The AC in room 201 has stopped working since yesterday.",
    priority: "high",
    status: "in-progress",
    assignedTo: "Amit Kumar",
    createdAt: "2024-12-18",
  },
  {
    userId: "USR004",
    userName: "Sneha Gupta",
    propertyId: "PROP002",
    propertyName: "Royal Hotel",
    title: "WiFi connectivity issues",
    description: "Internet connection is very slow in the common area.",
    priority: "medium",
    status: "open",
    createdAt: "2024-12-17",
  },
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await User.deleteMany();
    await Property.deleteMany();
    await Payment.deleteMany();
    await Complaint.deleteMany();
    await Subscription.deleteMany();

    await User.insertMany(users);
    await Property.insertMany(properties);
    await Payment.insertMany(payments);
    await Complaint.insertMany(complaints);
    await Subscription.insertMany(subscriptions);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    if (error.codeName === 'AuthenticationFailed' || error.message.includes('bad auth') || error.message.includes('authentication failed')) {
      console.error('\n❌ Authentication Failed! Please check your MongoDB URI in the .env file.');
      console.error('   - Verify your username and password.');
      console.error('   - Ensure special characters in the password are URL encoded.');
      console.error('   - Check if your IP is whitelisted in MongoDB Atlas.\n');
    } else {
      console.error(`\n❌ Error: ${error.message}\n`);
    }
    process.exit(1);
  }
};

importData();
