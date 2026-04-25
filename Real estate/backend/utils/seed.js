/**
 * Database seeder — run with: npm run seed
 * Creates: 1 admin, 2 agents, 2 sellers, 1 buyer, and sample properties.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Property = require('../models/Property');
const connectDB = require('../config/db');

const seed = async () => {
  await connectDB();
  console.log('🌱 Seeding database...');

  await Promise.all([
    User.deleteMany({}),
    Property.deleteMany({}),
  ]);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@realestate.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1-555-0100',
  });

  const agent1 = await User.create({
    name: 'Sarah Johnson',
    email: 'sarah@realestate.com',
    password: 'agent123',
    role: 'agent',
    phone: '+1-555-0101',
    agency: 'Premier Realty',
    bio: 'Top-performing agent with 10+ years of experience in luxury properties.',
  });

  const agent2 = await User.create({
    name: 'David Chen',
    email: 'david@realestate.com',
    password: 'agent123',
    role: 'agent',
    phone: '+1-555-0102',
    agency: 'Urban Homes',
    bio: 'Specialist in urban apartments and condos.',
  });

  const seller = await User.create({
    name: 'Maria Lopez',
    email: 'maria@example.com',
    password: 'seller123',
    role: 'seller',
    phone: '+1-555-0103',
  });

  await User.create({
    name: 'John Buyer',
    email: 'buyer@example.com',
    password: 'buyer123',
    role: 'buyer',
  });

  const sampleProperties = [
    {
      title: 'Luxury 3BR Apartment in Downtown',
      description:
        'Beautifully renovated 3-bedroom apartment with panoramic city views, modern kitchen, and premium finishes. Walking distance to parks, restaurants, and public transit.',
      price: 450000,
      listingType: 'sale',
      propertyType: 'apartment',
      status: 'active',
      featured: true,
      address: '123 Main Street, Apt 15B',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10001',
      location: { lat: 40.7128, lng: -74.006 },
      bedrooms: 3,
      bathrooms: 2,
      area: 1500,
      yearBuilt: 2018,
      parking: 1,
      features: ['balcony', 'gym', 'pool', 'elevator'],
      amenities: ['24/7 security', 'concierge', 'rooftop terrace'],
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
      ],
      owner: agent1._id,
    },
    {
      title: 'Cozy Family House with Garden',
      description:
        'Charming 4-bedroom family home featuring a large backyard, open-plan kitchen, and quiet suburban neighborhood. Perfect for growing families.',
      price: 320000,
      listingType: 'sale',
      propertyType: 'house',
      status: 'active',
      featured: true,
      address: '456 Oak Avenue',
      city: 'Austin',
      state: 'TX',
      country: 'USA',
      zipCode: '73301',
      location: { lat: 30.2672, lng: -97.7431 },
      bedrooms: 4,
      bathrooms: 3,
      area: 2400,
      yearBuilt: 2010,
      parking: 2,
      features: ['garden', 'garage', 'fireplace'],
      amenities: ['schools nearby', 'park access'],
      images: [
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200',
      ],
      owner: seller._id,
    },
    {
      title: 'Modern Studio for Rent',
      description:
        'Fully furnished studio apartment in a prime location. Ideal for students or young professionals.',
      price: 1200,
      listingType: 'rent',
      propertyType: 'studio',
      status: 'active',
      address: '789 Broadway, Apt 4C',
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      zipCode: '94103',
      location: { lat: 37.7749, lng: -122.4194 },
      bedrooms: 1,
      bathrooms: 1,
      area: 550,
      yearBuilt: 2015,
      features: ['furnished', 'wifi', 'laundry'],
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
      ],
      owner: agent2._id,
    },
    {
      title: 'Beachfront Villa with Private Pool',
      description:
        'Stunning 5-bedroom villa directly on the beach. Private pool, modern architecture, and unparalleled ocean views.',
      price: 1850000,
      listingType: 'sale',
      propertyType: 'villa',
      status: 'active',
      featured: true,
      address: '12 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      country: 'USA',
      zipCode: '33139',
      location: { lat: 25.7617, lng: -80.1918 },
      bedrooms: 5,
      bathrooms: 4,
      area: 4500,
      yearBuilt: 2020,
      parking: 3,
      features: ['pool', 'beach access', 'garden', 'smart home'],
      amenities: ['security system', 'home theater'],
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
      ],
      owner: agent1._id,
    },
    {
      title: 'Downtown Office Space',
      description:
        'Premium office space perfect for a growing startup. Open layout, glass walls, modern amenities.',
      price: 3500,
      listingType: 'rent',
      propertyType: 'office',
      status: 'active',
      address: '500 Business Center, Floor 12',
      city: 'Chicago',
      state: 'IL',
      country: 'USA',
      zipCode: '60601',
      location: { lat: 41.8781, lng: -87.6298 },
      bedrooms: 0,
      bathrooms: 2,
      area: 2000,
      yearBuilt: 2017,
      features: ['meeting rooms', 'wifi', 'kitchen'],
      images: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200',
      ],
      owner: agent2._id,
    },
    {
      title: 'Suburban Condo with Lake View',
      description:
        '2-bedroom condo with beautiful lake views, swimming pool, and gym. Great community amenities.',
      price: 275000,
      listingType: 'sale',
      propertyType: 'condo',
      status: 'active',
      address: '88 Lakeside Drive',
      city: 'Seattle',
      state: 'WA',
      country: 'USA',
      zipCode: '98101',
      location: { lat: 47.6062, lng: -122.3321 },
      bedrooms: 2,
      bathrooms: 2,
      area: 1100,
      yearBuilt: 2012,
      parking: 1,
      features: ['lake view', 'pool', 'gym'],
      images: [
        'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=1200',
      ],
      owner: seller._id,
    },
  ];

  await Property.insertMany(sampleProperties);

  console.log('✅ Seed complete!');
  console.log('---');
  console.log('Login credentials:');
  console.log('  Admin:  admin@realestate.com / admin123');
  console.log('  Agent:  sarah@realestate.com / agent123');
  console.log('  Seller: maria@example.com / seller123');
  console.log('  Buyer:  buyer@example.com / buyer123');
  console.log('---');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
