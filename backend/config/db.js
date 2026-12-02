import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/empathwrite',
      {
        family: 4,
        serverSelectionTimeoutMS: 10000
      }
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    console.warn('WARNING: Backend is running without an active database connection. Database operations will fail until MongoDB connects.');
  }
};

export default connectDB;
