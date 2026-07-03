import express from 'express';
import Registration from '../models/Registration.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { email, event } = req.body;

    // Check if already registered
    const existing = await Registration.findOne({ email, event });
    if (existing) {
      return res.status(409).json({ message: 'You have already registered for this event' });
    }

    const registration = await Registration.create(req.body);
    res.status(201).json(registration);
  } catch (error) {
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({ message: 'You have already registered for this event' });
    }
    res.status(400).json({ message: 'Error creating registration', error: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  const registrations = await Registration.find().sort({ createdAt: -1 });
  res.json(registrations);
});

router.delete('/:id', auth, async (req, res) => {
  await Registration.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
