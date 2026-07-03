import express from 'express';
import ChatMessage from '../models/ChatMessage.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const message = await ChatMessage.create(req.body);
  res.status(201).json(message);
});

router.get('/', auth, async (req, res) => {
  const messages = await ChatMessage.find().sort({ createdAt: -1 });
  res.json(messages);
});

router.delete('/:id', auth, async (req, res) => {
  await ChatMessage.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
