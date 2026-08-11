import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aurelis');
    console.log(`[AURELIS DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[AURELIS DB Warning] MongoDB Connection failed (${error.message}). API will run in mock-friendly mode.`);
  }
};
