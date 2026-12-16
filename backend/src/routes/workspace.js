import { Router } from 'express';
import { z } from 'zod';
import { WorkspaceItem } from '../models/WorkspaceItem.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();
const createItem = z.object({
  kind: z.enum(['task', 'note', 'focus']),
  title: z.string().trim().min(1).max(200),
  content: z.string().max(12000).optional(),
  tags: z.array(z.string().trim().max(40)).max(12).optional(),
  durationMinutes: z.number().int().min(1).max(240).optional()
});
const updateItem = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  content: z.string().max(12000).optional(),
  tags: z.array(z.string().trim().max(40)).max(12).optional(),
  completed: z.boolean().optional(),
  pinned: z.boolean().optional()
}).refine((value) => Object.keys(value).length > 0);

router.get('/', asyncHandler(async (req, res) => {
  const filter = { userId: req.user.sub };
  if (req.query.kind) filter.kind = req.query.kind;
  const items = await WorkspaceItem.find(filter).sort({ createdAt: -1 }).limit(200);
  return res.json({ items });
}));

router.post('/', asyncHandler(async (req, res) => {
  const input = createItem.parse(req.body);
  const item = await WorkspaceItem.create({ ...input, userId: req.user.sub });
  return res.status(201).json({ item });
}));

router.patch('/:id', asyncHandler(async (req, res) => {
  const changes = updateItem.parse(req.body);
  const item = await WorkspaceItem.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.sub },
    { $set: changes },
    { new: true, runValidators: true }
  );
  if (!item) return res.status(404).json({ error: 'Workspace item not found.' });
  return res.json({ item });
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const item = await WorkspaceItem.findOneAndDelete({ _id: req.params.id, userId: req.user.sub });
  if (!item) return res.status(404).json({ error: 'Workspace item not found.' });
  return res.status(204).end();
}));

export default router;
