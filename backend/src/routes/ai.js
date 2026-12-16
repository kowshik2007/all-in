import { Router } from 'express';
import { z } from 'zod';
import { replyToPrompt } from '../services/aiService.js';
import { WorkspaceItem } from '../models/WorkspaceItem.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();
const promptSchema = z.object({ prompt: z.string().trim().min(1).max(6000) });

router.post('/chat', asyncHandler(async (req, res) => {
  const { prompt } = promptSchema.parse(req.body);
  const [tasks, notes, focusSessions] = await Promise.all([
    WorkspaceItem.countDocuments({ userId: req.user.sub, kind: 'task', completed: false }),
    WorkspaceItem.countDocuments({ userId: req.user.sub, kind: 'note' }),
    WorkspaceItem.countDocuments({ userId: req.user.sub, kind: 'focus' })
  ]);
  const response = await replyToPrompt(prompt);
  return res.json({ response, workspace: { openTasks: tasks, notes, focusSessions } });
}));

export default router;
