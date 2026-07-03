import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  image: { type: String },
  attendees: { type: Number, default: 0 },
  capacity: { type: Number },
  category: { type: String, default: 'General' },
  tags: [String],
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed'], default: 'upcoming' },
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
