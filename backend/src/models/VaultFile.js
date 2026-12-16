import mongoose from 'mongoose';

const vaultFileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  originalName: { type: String, required: true, maxlength: 255 },
  contentType: { type: String, required: true, maxlength: 150 },
  size: { type: Number, required: true, min: 1, max: 10 * 1024 * 1024 },
  data: { type: Buffer, required: true, select: false },
  createdAt: { type: Date, default: Date.now }
});

export const VaultFile = mongoose.models.VaultFile || mongoose.model('VaultFile', vaultFileSchema);
