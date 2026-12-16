import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User } from '../models/User.js';
import { env } from '../config/env.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();
const credentials = z.object({
  email: z.string().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(10).max(128)
});
const registration = credentials.extend({ name: z.string().trim().min(1).max(80) });

function issueToken(user) {
  return jwt.sign({ sub: user.id, name: user.name, email: user.email }, env.jwtSecret, { expiresIn: '7d' });
}

router.post('/register', asyncHandler(async (req, res) => {
  const input = registration.parse(req.body);
  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await User.create({ ...input, passwordHash });
  return res.status(201).json({
    token: issueToken(user),
    user: { id: user.id, name: user.name, email: user.email }
  });
}));

router.post('/login', asyncHandler(async (req, res) => {
  const input = credentials.parse(req.body);
  const user = await User.findOne({ email: input.email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    return res.status(401).json({ error: 'Email or password is incorrect.' });
  }
  return res.json({ token: issueToken(user), user: { id: user.id, name: user.name, email: user.email } });
}));

router.get('/me', requireAuth, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.sub).select('name email createdAt');
  if (!user) return res.status(401).json({ error: 'Account no longer exists.' });
  return res.json({ user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt } });
}));

export default router;
