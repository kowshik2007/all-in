import mongoose from 'mongoose';

const workspaceItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  kind: { type: String, enum: ['task', 'note', 'focus'], required: true },
  title: { type: String, required: true, trim: true, maxlength: 200 },
  content: { type: String, default: '', maxlength: 12000 },
  tags: { type: [String], default: [] },
  completed: { type: Boolean, default: false },
  pinned: { type: Boolean, default: false },
  durationMinutes: { type: Number, min: 1, max: 240 },
  createdAt: { type: Date, default: Date.now }
});

workspaceItemSchema.index({ userId: 1, kind: 1, createdAt: -1 });

export const WorkspaceItem = mongoose.models.WorkspaceItem
  || mongoose.model('WorkspaceItem', workspaceItemSchema);
