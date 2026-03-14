import mongoose from 'mongoose';
import { env } from '../config/env';
import { logger } from '../logger/logger';

/**
 * Establishes a connection to MongoDB via Mongoose.
 * Retries are handled automatically by the MongoDB driver.
 */
export async function connectDatabase(): Promise<void> {
  mongoose.connection.on('connected', () =>
    logger.info('MongoDB connected', { uri: env.MONGO_URI }),
  );
  mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'));
  mongoose.connection.on('error', (err: Error) =>
    logger.error('MongoDB connection error', { err }),
  );

  await mongoose.connect(env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });
}

/**
 * Gracefully closes the MongoDB connection.
 */
export async function disconnectDatabase(): Promise<void> {
  await mongoose.connection.close();
  logger.info('MongoDB connection closed');
}
