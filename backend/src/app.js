import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { requireAuth } from './middleware/auth.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import authRouter from './routes/auth.js';
import workspaceRouter from './routes/workspace.js';
import aiRouter from './routes/ai.js';
import vaultRouter from './routes/vault.js';

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: env.clientUrl }));
  app.use(express.json({ limit: '1mb' }));
  app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }), authRouter);
  app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'all-in-api' }));
  app.use('/api/workspace', requireAuth, workspaceRouter);
  app.use('/api/ai', requireAuth, aiRouter);
  app.use('/api/vault', requireAuth, vaultRouter);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
