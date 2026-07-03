import express from 'express';
import SuccessStory from '../models/SuccessStory.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all success stories
router.get('/', async (req, res) => {
  try {
    const stories = await SuccessStory.find().sort({ createdAt: -1 });
    res.json(stories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching success stories', error: error.message });
  }
});

// Get single success story
router.get('/:id', async (req, res) => {
  try {
    const story = await SuccessStory.findById(req.params.id);
    if (!story) return res.status(404).json({ message: 'Success story not found' });
    res.json(story);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching success story', error: error.message });
  }
});

// Create success story
router.post('/', authenticateToken, async (req, res) => {
  try {
    const story = new SuccessStory(req.body);
    await story.save();
    res.status(201).json(story);
  } catch (error) {
    res.status(400).json({ message: 'Error creating success story', error: error.message });
  }
});

// Update success story
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const story = await SuccessStory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!story) return res.status(404).json({ message: 'Success story not found' });
    res.json(story);
  } catch (error) {
    res.status(400).json({ message: 'Error updating success story', error: error.message });
  }
});

// Delete success story
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const story = await SuccessStory.findByIdAndDelete(req.params.id);
    if (!story) return res.status(404).json({ message: 'Success story not found' });
    res.json({ message: 'Success story deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting success story', error: error.message });
  }
});

export default router;
