// config/db.js
// This file is responsible for connecting our app to MongoDB using Mongoose.

const mongoose = require('mongoose');

/**
 * Connect to MongoDB using the connection string from environment variables.
 * - The connection string should be stored in MONGO_URI inside .env
 * - We keep DB connection logic in a separate file to keep server.js clean.
 */
async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    // Fail fast if .env is missing or MONGO_URI isn't defined.
    throw new Error('Missing MONGO_URI in environment variables');
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    // Exit the process so the app doesn't run in a broken state.
    process.exit(1);
  }
}

module.exports = connectDB;
