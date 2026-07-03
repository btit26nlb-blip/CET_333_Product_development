import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema({
  author: { type: String, default: 'visitor' },
  content: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('ChatMessage', chatMessageSchema);
