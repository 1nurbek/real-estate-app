const express = require('express');
const Property = require('../models/Property');
const Favorite = require('../models/Favorite');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   GET /api/properties
 * @desc    List + search + filter + paginate
 */
router.get('/', async (req, res, next) => {
  try {
    const {
      q,              // free-text search
      city,
      propertyType,
      listingType,
      minPrice,
      maxPrice,
      minBedrooms,
      minBathrooms,
      minArea,
      featured,
      status = 'active',
      sort = '-createdAt',
      page = 1,
      limit = 12,
    } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (city) filter.city = new RegExp(`^${city}$`, 'i');
    if (propertyType) filter.propertyType = propertyType;
    if (listingType) filter.listingType = listingType;
    if (featured === 'true') filter.featured = true;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (minBedrooms) filter.bedrooms = { $gte: Number(minBedrooms) };
    if (minBathrooms) filter.bathrooms = { $gte: Number(minBathrooms) };
    if (minArea) filter.area = { $gte: Number(minArea) };

    if (q) {
      filter.$or = [
        { title: new RegExp(q, 'i') },
        { description: new RegExp(q, 'i') },
        { address: new RegExp(q, 'i') },
        { city: new RegExp(q, 'i') },
      ];
    }

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Number(limit));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Property.find(filter)
        .populate('owner', 'name email phone avatar role agency')
        .populate('agent', 'name email phone avatar agency')
        .sort(sort)
        .skip(skip)
        .limit(limitNum),
      Property.countDocuments(filter),
    ]);

    res.json({
      items,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      limit: limitNum,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   GET /api/properties/featured
 */
router.get('/featured', async (_req, res, next) => {
  try {
    const items = await Property.find({ status: 'active', featured: true })
      .populate('owner', 'name avatar')
      .limit(6)
      .sort('-createdAt');
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   GET /api/properties/:id
 */
router.get('/:id', async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('owner', 'name email phone avatar role agency bio')
      .populate('agent', 'name email phone avatar agency');
    if (!property) return res.status(404).json({ message: 'Property not found' });

    // increment views
    property.views += 1;
    await property.save();

    res.json({ property });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   POST /api/properties
 * @desc    Seller/agent creates new listing (goes to 'pending' for admin review)
 */
router.post('/', protect, authorize('seller', 'agent', 'admin'), async (req, res, next) => {
  try {
    const payload = { ...req.body, owner: req.user._id };
    if (req.user.role === 'admin') payload.status = req.body.status || 'active';
    const property = await Property.create(payload);
    res.status(201).json({ property });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   PUT /api/properties/:id
 */
router.put('/:id', protect, async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const isOwner = property.owner.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to edit this listing' });
    }

    Object.assign(property, req.body);
    // non-admins can't self-approve
    if (req.user.role !== 'admin' && req.body.status === 'active') {
      property.status = 'pending';
    }
    await property.save();
    res.json({ property });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   DELETE /api/properties/:id
 */
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const isOwner = property.owner.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await property.deleteOne();
    await Favorite.deleteMany({ property: property._id });
    res.json({ message: 'Property deleted' });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   GET /api/properties/user/mine
 * @desc    Get current user's listings
 */
router.get('/user/mine', protect, async (req, res, next) => {
  try {
    const items = await Property.find({ owner: req.user._id }).sort('-createdAt');
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
