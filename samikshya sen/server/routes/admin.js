import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const existing = await Admin.findOne({ email });
  if (existing) return res.status(409).json({ message: 'Admin exists' });
  const hash = await bcrypt.hash(password, 10);
  const admin = await Admin.create({ email, password: hash });
  res.status(201).json({ id: admin._id, email: admin.email });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET || 'aderasecret', { expiresIn: '6h' });
  res.json({ token });
});

router.get('/', auth, async (req, res) => {
  const admins = await Admin.find().select('-password');
  res.json(admins);
});

router.patch('/:id', auth, async (req, res) => {
  const admin = await Admin.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
  res.json(admin);
});

router.patch('/:id/password', auth, async (req, res) => {
  try {
    const { password } = req.body;

    // Validate password length
    if (!password || password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    // Find admin
    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    // Hash and update password
    const hash = await bcrypt.hash(password, 12);
    await Admin.findByIdAndUpdate(req.params.id, { password: hash });

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Password update error:', error);
    res.status(500).json({ message: 'Failed to update password' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  await Admin.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
