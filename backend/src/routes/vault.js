import { Router } from 'express';
import multer from 'multer';
import mongoose from 'mongoose';
import { VaultFile } from '../models/VaultFile.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 }
});

router.get('/', asyncHandler(async (req, res) => {
  const files = await VaultFile.find({ userId: req.user.sub })
    .select('originalName contentType size createdAt')
    .sort({ createdAt: -1 })
    .limit(100);
  return res.json({ files });
}));

router.post('/', upload.single('file'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Choose a file to upload.' });
  const originalName = req.file.originalname.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 255);
  const file = await VaultFile.create({
    userId: req.user.sub,
    originalName: originalName || 'untitled',
    contentType: req.file.mimetype.slice(0, 150),
    size: req.file.size,
    data: req.file.buffer
  });
  return res.status(201).json({
    file: { id: file.id, originalName: file.originalName, contentType: file.contentType, size: file.size, createdAt: file.createdAt }
  });
}));

router.get('/:id/download', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: 'File not found.' });
  const file = await VaultFile.findOne({ _id: req.params.id, userId: req.user.sub }).select('+data');
  if (!file) return res.status(404).json({ error: 'File not found.' });
  res.set({
    'content-type': file.contentType,
    'content-length': file.size,
    'content-disposition': `attachment; filename*=UTF-8''${encodeURIComponent(file.originalName)}`,
    'x-content-type-options': 'nosniff'
  });
  return res.send(file.data);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: 'File not found.' });
  const file = await VaultFile.findOneAndDelete({ _id: req.params.id, userId: req.user.sub });
  if (!file) return res.status(404).json({ error: 'File not found.' });
  return res.status(204).end();
}));

export default router;
