const mongoose = require('mongoose');

let memoryServer = null;

const connectDB = async () => {
  // Try the configured MONGO_URI first (with a short timeout in dev)
  const uri = process.env.MONGO_URI;
  const isDev = process.env.NODE_ENV !== 'production';

  if (uri && uri !== 'mongodb://localhost:27017/makhana-store' || !isDev) {
    // In production, or when a non-default URI is set, fail hard if it doesn't connect
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (err) {
      if (!isDev) {
        console.error(`MongoDB Connection Error: ${err.message}`);
        process.exit(1);
      }
      console.warn(`⚠️  Could not reach ${uri} — falling back to in-memory MongoDB`);
    }
  } else if (uri) {
    // Default localhost URI — try it briefly, silently fall back
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch {
      console.warn('⚠️  Local MongoDB not running — starting in-memory database');
    }
  }

  // In-memory fallback for development
  const { MongoMemoryServer } = require('mongodb-memory-server');
  memoryServer = await MongoMemoryServer.create();
  const memUri = memoryServer.getUri();
  await mongoose.connect(memUri);
  console.log('✅ Using in-memory MongoDB (dev mode — data resets on restart)');
};

module.exports = connectDB;
