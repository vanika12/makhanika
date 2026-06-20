const mongoose = require('mongoose');
const slugify = require('slugify');

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    images: [String],
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: [true, 'Description is required'] },
    shortDescription: { type: String },
    category: {
      type: String,
      required: true,
      enum: ['classic', 'flavored', 'premium', 'gift-pack', 'combo'],
    },
    flavor: {
      type: String,
      enum: ['peri-peri', 'pudina', 'cheese', 'himalayan-salt', 'caramel', 'classic-roasted', 'butter', 'masala', 'chocolate', 'other'],
    },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    discountPrice: { type: Number, min: 0 },
    discountPercent: { type: Number, default: 0 },
    stock: { type: Number, required: true, default: 0 },
    weight: { type: String },
    images: [
      {
        url: { type: String, required: true },
        publicId: String,
      },
    ],
    nutritionFacts: {
      calories: String,
      protein: String,
      carbohydrates: String,
      fat: String,
      fiber: String,
      sodium: String,
      servingSize: String,
    },
    ingredients: [String],
    tags: [String],
    reviews: [reviewSchema],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false },
    newArrival: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    soldCount: { type: Number, default: 0 },
    metaTitle: String,
    metaDescription: String,
  },
  { timestamps: true }
);

productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  if (this.discountPrice) {
    this.discountPercent = Math.round(((this.price - this.discountPrice) / this.price) * 100);
  }
  next();
});

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, flavor: 1 });
productSchema.index({ featured: 1, bestseller: 1 });

module.exports = mongoose.model('Product', productSchema);
