const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer = null;

const connectDB = async () => {
  // Support both MONGO_URI and MONGODB_URI env vars
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/lifewatersolutions';
  
  // Try connecting to the configured MongoDB URI first
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000, // 5 second timeout
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.log(`⚠️  Could not connect to ${uri}: ${error.message}`);
    console.log('🔄 Falling back to in-memory MongoDB...');
  }

  // Fallback: Start in-memory MongoDB
  try {
    mongoServer = await MongoMemoryServer.create({
      instance: {
        dbName: 'lifewatersolutions',
      },
      binary: {
        downloadDir: `${__dirname}/../.mongodb-binaries`,
      },
    });
    
    const memUri = mongoServer.getUri();
    console.log(`🧠 Starting in-memory MongoDB at: ${memUri}`);
    
    const conn = await mongoose.connect(memUri, {
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log(`✅ In-Memory MongoDB Connected: ${conn.connection.host}`);
    console.log('💾 Note: Data will persist only during this session. For permanent storage, install MongoDB locally or set MONGO_URI env var.');
    return conn;
  } catch (error) {
    console.error(`❌ Failed to start in-memory MongoDB: ${error.message}`);
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = async () => {
  if (mongoServer) {
    console.log('🛑 Stopping in-memory MongoDB...');
    await mongoServer.stop();
  }
  await mongoose.connection.close();
  process.exit(0);
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

module.exports = connectDB;
