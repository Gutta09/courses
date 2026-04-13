import mongoose from 'mongoose';

declare global {
  var mongooseConnection: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}

const MONGODB_URI =
  process.env.MONGODB_URI ||
  (process.env.NODE_ENV !== 'production' ? 'mongodb://127.0.0.1:27017/learnwave' : undefined);

const cached =
  global.mongooseConnection ||
  (global.mongooseConnection = {
    conn: null,
    promise: null,
  });

/**
 * Connect to MongoDB with connection pooling and error handling
 * Optimized for both local development and production environments
 */
export async function connectToDatabase() {
  if (!MONGODB_URI) {
    throw new Error(
      'Missing MONGODB_URI environment variable. ' +
      'Add MONGODB_URI to .env.local or set it as an environment variable.'
    );
  }

  // Return existing connection if already connected
  if (cached.conn) {
    return cached.conn;
  }

  // Use cached promise to prevent multiple concurrent connections
  if (!cached.promise) {
    const mongooseOptions = {
      dbName: process.env.MONGODB_DB || undefined,
      bufferCommands: false,
      // Connection pooling settings
      maxPoolSize: 10, // Maximum number of connections in the pool
      minPoolSize: 2, // Minimum number of connections in the pool
      // Timeouts
      serverSelectionTimeoutMS: 5000, // 5 seconds to find a server
      socketTimeoutMS: 45000, // 45 seconds socket timeout
      // Retry settings
      retryWrites: true,
      retryReads: true,
      // Connection monitoring
      heartbeatFrequencyMS: 10000, // 10 seconds heartbeat
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, mongooseOptions)
      .then((mongooseInstance) => {
        console.log('✓ MongoDB connected successfully');
        // Monitor connection events
        mongooseInstance.connection.on('disconnected', () => {
          console.warn('MongoDB disconnected');
          cached.conn = null;
          cached.promise = null;
        });
        
        mongooseInstance.connection.on('error', (error) => {
          console.error('MongoDB connection error:', error);
          cached.conn = null;
          cached.promise = null;
        });

        return mongooseInstance;
      })
      .catch((error) => {
        console.error('MongoDB connection failed:', error.message);
        cached.promise = null;
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    
    // Provide helpful error messages
    if (error instanceof Error) {
      if (error.message.includes('ECONNREFUSED')) {
        throw new Error(
          'Cannot connect to MongoDB. Ensure MongoDB is running on localhost:27017'
        );
      } else if (error.message.includes('authentication')) {
        throw new Error(
          'MongoDB authentication failed. Check your MONGODB_URI credentials.'
        );
      }
    }
    
    throw error;
  }

  return cached.conn;
}
