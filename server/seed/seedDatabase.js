import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { initialWatchesData } from '../controllers/productController.js';

dotenv.config();

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aurelis';
    await mongoose.connect(mongoUri);
    console.log('[AURELIS SEED] Connected to MongoDB...');

    await Product.deleteMany({});
    console.log('[AURELIS SEED] Cleared existing products...');

    await Product.insertMany(initialWatchesData);
    console.log('[AURELIS SEED] Successfully seeded 6 luxury watches into database!');

    process.exit(0);
  } catch (error) {
    console.error(`[AURELIS SEED ERROR] ${error.message}`);
    process.exit(1);
  }
};

seedDB();
