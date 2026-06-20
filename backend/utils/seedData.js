require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
const Coupon = require('../models/Coupon');

const MAKHANA = '/images/makhana-product.svg';
const PLACEHOLDER = MAKHANA;
const PLACEHOLDER2 = MAKHANA;
const PLACEHOLDER3 = MAKHANA;

const products = [
  {
    name: 'Peri Peri Makhana',
    description: 'Experience the fiery kick of our Peri Peri Makhana — handpicked lotus seeds tossed in a vibrant blend of tangy tomato, smoky paprika, and a dash of African bird\'s eye chilli. Perfect for the bold, adventurous palate.',
    shortDescription: 'Bold & spicy with tangy peri peri seasoning',
    category: 'flavored',
    flavor: 'peri-peri',
    price: 299,
    discountPrice: 249,
    stock: 100,
    weight: '70g',
    images: [{ url: PLACEHOLDER }, { url: PLACEHOLDER2 }],
    nutritionFacts: { calories: '320 kcal', protein: '9g', carbohydrates: '65g', fat: '4g', fiber: '14g', sodium: '280mg', servingSize: '30g' },
    ingredients: ['Makhana (Fox Nuts)', 'Sunflower Oil', 'Peri Peri Seasoning', 'Salt', 'Spices'],
    tags: ['spicy', 'peri-peri', 'flavored', 'bestseller'],
    featured: true,
    bestseller: true,
    rating: 4.8,
    numReviews: 124,
    soldCount: 850,
  },
  {
    name: 'Pudina Makhana',
    description: 'Refreshingly cool and minty, our Pudina Makhana is made with fresh pudina leaves sourced from Himalayan farms. Each puff is lightly seasoned and air-roasted to preserve its delicate crunch.',
    shortDescription: 'Cool & refreshing mint-flavored makhana',
    category: 'flavored',
    flavor: 'pudina',
    price: 279,
    discountPrice: 239,
    stock: 80,
    weight: '70g',
    images: [{ url: PLACEHOLDER2 }, { url: PLACEHOLDER }],
    nutritionFacts: { calories: '290 kcal', protein: '9g', carbohydrates: '62g', fat: '3g', fiber: '14g', sodium: '180mg', servingSize: '30g' },
    ingredients: ['Makhana (Fox Nuts)', 'Sunflower Oil', 'Pudina Powder', 'Rock Salt', 'Amchur'],
    tags: ['mint', 'refreshing', 'pudina'],
    featured: true,
    bestseller: true,
    rating: 4.7,
    numReviews: 98,
    soldCount: 720,
  },
  {
    name: 'Cheese & Herbs Makhana',
    description: 'Indulge in the rich, creamy goodness of real cheddar cheese blended with aromatic herbs. Our Cheese & Herbs Makhana is oven-roasted to perfection — a premium snack for cheese lovers.',
    shortDescription: 'Rich cheddar cheese with aromatic herbs',
    category: 'flavored',
    flavor: 'cheese',
    price: 319,
    discountPrice: 269,
    stock: 60,
    weight: '70g',
    images: [{ url: PLACEHOLDER3 }, { url: PLACEHOLDER }],
    nutritionFacts: { calories: '340 kcal', protein: '11g', carbohydrates: '60g', fat: '8g', fiber: '12g', sodium: '320mg', servingSize: '30g' },
    ingredients: ['Makhana (Fox Nuts)', 'Cheddar Cheese Powder', 'Sunflower Oil', 'Mixed Herbs', 'Salt'],
    tags: ['cheese', 'herbs', 'premium', 'indulgent'],
    featured: true,
    bestseller: false,
    rating: 4.6,
    numReviews: 76,
    soldCount: 490,
  },
  {
    name: 'Himalayan Pink Salt Makhana',
    description: 'Simple yet sophisticated — our Himalayan Pink Salt Makhana lets the natural flavor of premium lotus seeds shine. Seasoned with mineral-rich pink salt for a clean, wholesome snack.',
    shortDescription: 'Pure & clean with mineral-rich pink salt',
    category: 'classic',
    flavor: 'himalayan-salt',
    price: 259,
    discountPrice: 219,
    stock: 120,
    weight: '70g',
    images: [{ url: PLACEHOLDER }, { url: PLACEHOLDER3 }],
    nutritionFacts: { calories: '275 kcal', protein: '10g', carbohydrates: '60g', fat: '2g', fiber: '15g', sodium: '140mg', servingSize: '30g' },
    ingredients: ['Makhana (Fox Nuts)', 'Himalayan Pink Salt', 'Sunflower Oil'],
    tags: ['pure', 'himalayan-salt', 'classic', 'healthy', 'gluten-free'],
    featured: true,
    bestseller: true,
    rating: 4.9,
    numReviews: 203,
    soldCount: 1200,
  },
  {
    name: 'Salted Caramel Makhana',
    description: 'A gourmet treat that balances sweet and salty perfectly. Our Salted Caramel Makhana uses handcrafted caramel coating with a pinch of sea salt — an indulgent snack that feels like dessert.',
    shortDescription: 'Gourmet sweet-salty caramel delight',
    category: 'premium',
    flavor: 'caramel',
    price: 349,
    discountPrice: 299,
    stock: 50,
    weight: '70g',
    images: [{ url: PLACEHOLDER2 }, { url: PLACEHOLDER3 }],
    nutritionFacts: { calories: '380 kcal', protein: '7g', carbohydrates: '72g', fat: '9g', fiber: '10g', sodium: '220mg', servingSize: '30g' },
    ingredients: ['Makhana (Fox Nuts)', 'Caramel Coating', 'Sea Salt', 'Sunflower Oil', 'Sugar'],
    tags: ['caramel', 'sweet', 'premium', 'gourmet', 'dessert'],
    featured: true,
    bestseller: false,
    rating: 4.7,
    numReviews: 89,
    soldCount: 380,
    newArrival: true,
  },
  {
    name: 'Classic Roasted Makhana',
    description: 'The OG — our Classic Roasted Makhana is slow-roasted in pure ghee with a touch of black pepper and rock salt. Rich in protein and antioxidants, this is the ultimate guilt-free snack.',
    shortDescription: 'Traditional ghee-roasted with black pepper',
    category: 'classic',
    flavor: 'classic-roasted',
    price: 249,
    discountPrice: 209,
    stock: 150,
    weight: '70g',
    images: [{ url: PLACEHOLDER3 }, { url: PLACEHOLDER2 }],
    nutritionFacts: { calories: '265 kcal', protein: '11g', carbohydrates: '58g', fat: '3g', fiber: '16g', sodium: '120mg', servingSize: '30g' },
    ingredients: ['Makhana (Fox Nuts)', 'Desi Ghee', 'Black Pepper', 'Rock Salt'],
    tags: ['classic', 'ghee', 'traditional', 'healthy', 'bestseller'],
    featured: true,
    bestseller: true,
    rating: 4.8,
    numReviews: 312,
    soldCount: 1850,
  },
  {
    name: 'Masala Makhana',
    description: 'A symphony of Indian spices — turmeric, chaat masala, cumin, and amchur come together to create our vibrant Masala Makhana. Authentic Indian flavors in every crunchy bite.',
    shortDescription: 'Vibrant Indian spice blend',
    category: 'flavored',
    flavor: 'masala',
    price: 289,
    discountPrice: 249,
    stock: 90,
    weight: '70g',
    images: [{ url: PLACEHOLDER }, { url: PLACEHOLDER2 }],
    nutritionFacts: { calories: '305 kcal', protein: '9g', carbohydrates: '63g', fat: '5g', fiber: '13g', sodium: '260mg', servingSize: '30g' },
    ingredients: ['Makhana (Fox Nuts)', 'Sunflower Oil', 'Chaat Masala', 'Turmeric', 'Cumin', 'Amchur', 'Salt'],
    tags: ['masala', 'spices', 'indian', 'tangy'],
    featured: false,
    bestseller: false,
    rating: 4.5,
    numReviews: 67,
    soldCount: 410,
    newArrival: true,
  },
  {
    name: 'Festive Gift Box — 6 Flavors',
    description: 'The perfect gift for every occasion. Our premium festive box includes all 6 signature flavors of MakhanaVerse, beautifully packaged in a handcrafted box. Ideal for Diwali, weddings, and corporate gifting.',
    shortDescription: 'Premium gift set with 6 signature flavors',
    category: 'gift-pack',
    flavor: 'other',
    price: 1299,
    discountPrice: 999,
    stock: 30,
    weight: '420g (6 × 70g)',
    images: [{ url: PLACEHOLDER2 }, { url: PLACEHOLDER }],
    nutritionFacts: { calories: 'Varies by flavor', protein: '9-11g', carbohydrates: '58-72g', fat: '2-9g', fiber: '10-16g', sodium: '120-320mg', servingSize: '30g per pack' },
    ingredients: ['See individual packs for ingredient details'],
    tags: ['gift', 'festive', 'combo', 'diwali', 'premium', 'hamper'],
    featured: true,
    bestseller: true,
    rating: 4.9,
    numReviews: 145,
    soldCount: 620,
  },
];

const coupons = [
  { code: 'WELCOME10', discountType: 'percentage', discountValue: 10, minOrderAmount: 200, maxDiscountAmount: 100, usageLimit: 1000, expiryDate: new Date('2026-12-31') },
  { code: 'FLAT50', discountType: 'fixed', discountValue: 50, minOrderAmount: 499, usageLimit: 500, expiryDate: new Date('2026-12-31') },
  { code: 'FESTIVE20', discountType: 'percentage', discountValue: 20, minOrderAmount: 500, maxDiscountAmount: 200, usageLimit: 200, expiryDate: new Date('2026-12-31') },
];

// Exported function — called from server.js after DB connect, or standalone CLI
const runSeed = async () => {
  await Product.deleteMany({});
  await Coupon.deleteMany({});

  for (const p of products) await Product.create(p);
  await Coupon.insertMany(coupons);

  const adminExists = await User.findOne({ email: 'admin@makhanaverse.com' });
  if (!adminExists) {
    await User.create({
      name: 'Admin',
      email: 'admin@makhanaverse.com',
      password: 'Admin@123',
      role: 'admin',
      isEmailVerified: true,
    });
  }

  console.log(`✅ Seeded ${products.length} products, ${coupons.length} coupons, admin user`);
  console.log('   Admin login: admin@makhanaverse.com / Admin@123');
  console.log('   Test coupons: WELCOME10 · FLAT50 · FESTIVE20');
};

module.exports = runSeed;

// CLI usage: node utils/seedData.js
if (require.main === module) {
  (async () => {
    try {
      const uri = process.env.MONGO_URI;
      try {
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
        console.log('Connected to MongoDB');
      } catch {
        // Local MongoDB not available — fall back to in-memory for the seed run.
        // NOTE: In-memory data is lost when this process exits.
        // To persist seed data, start the server with `npm run dev` instead;
        // it auto-seeds on first run and keeps data alive while it is running.
        console.warn('⚠️  Local MongoDB not available. Falling back to in-memory DB.');
        console.warn('    Data seeded here will NOT persist. Run `npm run dev` to auto-seed a live server.');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const memServer = await MongoMemoryServer.create();
        await mongoose.connect(memServer.getUri());
        console.log('✅ Using in-memory MongoDB for this seed run');
      }
      await runSeed();
      process.exit(0);
    } catch (err) {
      console.error('Seed error:', err.message);
      process.exit(1);
    }
  })();
}
