const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   PUT /api/users/profile
 * @desc    Update current user's profile
 */
router.put('/profile', protect, async (req, res, next) => {
  try {
    const allowed = ['name', 'phone', 'avatar', 'agency', 'bio'];
    const updates = {};
    allowed.forEach((k) => {
      if (req.body[k] !== undefined) updates[k] = req.body[k];
    });
    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   GET /api/users/:id
 * @desc    Public profile
 */
router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-email');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
