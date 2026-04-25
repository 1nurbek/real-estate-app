const express = require('express');
const Favorite = require('../models/Favorite');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   GET /api/favorites
 */
router.get('/', protect, async (req, res, next) => {
  try {
    const favs = await Favorite.find({ user: req.user._id })
      .populate({
        path: 'property',
        populate: { path: 'owner', select: 'name avatar' },
      })
      .sort('-createdAt');
    res.json({ items: favs });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   POST /api/favorites/:propertyId
 * @desc    Toggle favorite
 */
router.post('/:propertyId', protect, async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.propertyId);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const existing = await Favorite.findOne({
      user: req.user._id,
      property: property._id,
    });

    if (existing) {
      await existing.deleteOne();
      property.favoritesCount = Math.max(0, property.favoritesCount - 1);
      await property.save();
      return res.json({ favorited: false });
    }

    await Favorite.create({ user: req.user._id, property: property._id });
    property.favoritesCount += 1;
    await property.save();
    res.json({ favorited: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
