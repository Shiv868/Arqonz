import express from 'express';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all mentors
router.get('/', authMiddleware, async (req, res) => {
  try {
    const mentors = await User.find({ role: 'mentor' }).select('-password');
    res.json(mentors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Follow/Unfollow mentor
router.patch('/:id/follow', authMiddleware, async (req, res) => {
  try {
    const mentor = await User.findById(req.params.id);
    if (!mentor) {
      return res.status(404).json({ message: 'Mentor not found' });
    }
    
    mentor.isFollowed = !mentor.isFollowed;
    await mentor.save();
    
    res.json(mentor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;