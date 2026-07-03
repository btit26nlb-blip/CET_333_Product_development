import mongoose from 'mongoose';

const successStorySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  content: { type: String, required: true },
  clientName: { type: String, required: true },
  clientCompany: { type: String, required: true },
  image: { type: String },
  resultMetrics: {
    metric1: String,
    metric2: String,
    metric3: String,
  },
  category: { type: String, default: 'General' },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('SuccessStory', successStorySchema);
