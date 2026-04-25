const express = require('express');
const Inquiry = require('../models/Inquiry');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   POST /api/inquiries
 * @desc    Submit a contact form / property inquiry (guest or user)
 */
router.post('/', async (req, res, next) => {
  try {
    const { property: propertyId, name, email, phone, message } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const inquiry = await Inquiry.create({
      property: property._id,
      recipient: property.owner,
      sender: req.user?._id,
      name,
      email,
      phone,
      message,
    });
    res.status(201).json({ inquiry });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   GET /api/inquiries/received
 * @desc    Inquiries addressed to current user (as owner/agent)
 */
router.get('/received', protect, async (req, res, next) => {
  try {
    const items = await Inquiry.find({ recipient: req.user._id })
      .populate('property', 'title images city price')
      .populate('sender', 'name email avatar')
      .sort('-createdAt');
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   PATCH /api/inquiries/:id
 * @desc    Update status (read/replied/archived)
 */
router.patch('/:id', protect, async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });
    if (
      inquiry.recipient.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (req.body.status) inquiry.status = req.body.status;
    await inquiry.save();
    res.json({ inquiry });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
