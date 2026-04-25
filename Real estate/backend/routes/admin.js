const express = require('express');
const User = require('../models/User');
const Property = require('../models/Property');
const Inquiry = require('../models/Inquiry');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect, authorize('admin'));

/**
 * @route   GET /api/admin/stats
 * @desc    Dashboard analytics
 */
router.get('/stats', async (_req, res, next) => {
  try {
    const [
      totalUsers,
      totalAgents,
      totalBuyers,
      totalProperties,
      pendingProperties,
      activeProperties,
      totalInquiries,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'agent' }),
      User.countDocuments({ role: 'buyer' }),
      Property.countDocuments(),
      Property.countDocuments({ status: 'pending' }),
      Property.countDocuments({ status: 'active' }),
      Inquiry.countDocuments(),
    ]);

    // recent
    const recentProperties = await Property.find()
      .populate('owner', 'name email')
      .sort('-createdAt')
      .limit(5);

    res.json({
      totals: {
        users: totalUsers,
        agents: totalAgents,
        buyers: totalBuyers,
        properties: totalProperties,
        pending: pendingProperties,
        active: activeProperties,
        inquiries: totalInquiries,
      },
      recentProperties,
    });
  } catch (err) {
    next(err);
  }
});

/** Users */
router.get('/users', async (_req, res, next) => {
  try {
    const users = await User.find().sort('-createdAt');
    res.json({ items: users });
  } catch (err) {
    next(err);
  }
});

router.patch('/users/:id', async (req, res, next) => {
  try {
    const allowed = ['role', 'isActive'];
    const updates = {};
    allowed.forEach((k) => {
      if (req.body[k] !== undefined) updates[k] = req.body[k];
    });
    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

router.delete('/users/:id', async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
});

/** Property moderation */
router.get('/properties', async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const items = await Property.find(filter)
      .populate('owner', 'name email role')
      .sort('-createdAt');
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.patch('/properties/:id', async (req, res, next) => {
  try {
    const allowed = ['status', 'featured'];
    const updates = {};
    allowed.forEach((k) => {
      if (req.body[k] !== undefined) updates[k] = req.body[k];
    });
    const p = await Property.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });
    if (!p) return res.status(404).json({ message: 'Property not found' });
    res.json({ property: p });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
