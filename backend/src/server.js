import { createServer } from 'node:http';
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { createApp } from './app.js';
import { connectDatabase, closeDatabase } from './config/db.js';
import { env } from './config/env.js';

await connectDatabase();

const app = createApp();
const server = createServer(app);
const io = new Server(server, { cors: { origin: env.clientUrl } });
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error('Authentication required.'));
  try {
    const user = jwt.verify(token, env.jwtSecret);
    socket.data.user = user.sub;
    return next();
  } catch {
    return next(new Error('Session is invalid or expired.'));
  }
});
io.on('connection', (socket) => {
  socket.join(`user:${socket.data.user}`);
});

server.listen(env.port, () => {
  console.log(`ALL IN API listening on http://localhost:${env.port}`);
});

async function shutdown() {
  io.close(async () => {
    await closeDatabase();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
