import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String },
  author: { type: String, default: 'Admin' },
  category: { type: String, default: 'General' },
  tags: [String],
  published: { type: Boolean, default: true },
  views: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Article', articleSchema);
