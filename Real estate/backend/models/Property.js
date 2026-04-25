const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 5000 },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },

    listingType: {
      type: String,
      enum: ['sale', 'rent'],
      required: true,
      default: 'sale',
    },
    propertyType: {
      type: String,
      enum: ['apartment', 'house', 'villa', 'condo', 'studio', 'office', 'land', 'commercial'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'sold', 'rented', 'rejected'],
      default: 'pending',
    },

    // Location
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true, index: true },
    state: { type: String, trim: true },
    country: { type: String, default: 'USA', trim: true },
    zipCode: { type: String, trim: true },
    location: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 },
    },

    // Details
    bedrooms: { type: Number, default: 0, min: 0 },
    bathrooms: { type: Number, default: 0, min: 0 },
    area: { type: Number, default: 0, min: 0 }, // sq ft / sq m
    areaUnit: { type: String, enum: ['sqft', 'sqm'], default: 'sqft' },
    yearBuilt: { type: Number },
    parking: { type: Number, default: 0 },
    floors: { type: Number, default: 1 },

    // Features
    features: [{ type: String }], // e.g. ["pool","garden","balcony","gym"]
    amenities: [{ type: String }],

    // Media
    images: [{ type: String }], // URLs
    videoUrl: { type: String },
    virtualTourUrl: { type: String },

    // Relationships
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    // Stats
    views: { type: Number, default: 0 },
    favoritesCount: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Text index for search
propertySchema.index({
  title: 'text',
  description: 'text',
  address: 'text',
  city: 'text',
});

module.exports = mongoose.model('Property', propertySchema);
