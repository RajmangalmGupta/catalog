import mongoose from 'mongoose';

// Configuration layer: handles database connectivity.
// This isolates connection logic from the rest of the application.

const connectDB = async () => {
  try {
    // Use environment variable if set, otherwise fallback to provided Atlas connection string
    const uri = process.env.MONGODB_URI || 'mongodb+srv://dixitarpan20:dixitarpan20@cluster0.2qyujqj.mongodb.net/?appName=Cluster0';
    // Mongoose 7+ automatically enables the new URL parser and unified topology
    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

export default connectDB;
