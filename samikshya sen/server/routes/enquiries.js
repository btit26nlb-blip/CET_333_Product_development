import express from 'express';
import Enquiry from '../models/Enquiry.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const enquiry = await Enquiry.create(req.body);
  res.status(201).json(enquiry);
});

router.get('/', auth, async (req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 });
  res.json(enquiries);
});

router.patch('/:id', auth, async (req, res) => {
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(enquiry);
});

router.delete('/:id', auth, async (req, res) => {
  await Enquiry.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
