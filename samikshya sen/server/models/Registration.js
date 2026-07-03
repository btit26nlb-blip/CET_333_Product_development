import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  event: { type: String, required: true },
}, { timestamps: true });

// Add unique compound index to prevent duplicate registrations per email per event
registrationSchema.index({ email: 1, event: 1 }, { unique: true });

export default mongoose.model('Registration', registrationSchema);
