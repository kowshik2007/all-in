import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer;

export async function connectDatabase() {
  let uri = env.mongoUri;
  if (env.useInMemoryDb) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
  }
  await mongoose.connect(uri);
  return mongoose.connection;
}

export async function closeDatabase() {
  await mongoose.disconnect();
  if (memoryServer) await memoryServer.stop();
}
