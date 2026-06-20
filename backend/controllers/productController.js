const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');

exports.getProducts = async (req, res) => {
  const {
    page = 1, limit = 12, sort = '-createdAt', category, flavor,
    minPrice, maxPrice, search, featured, bestseller, inStock,
  } = req.query;

  const query = { isActive: true };

  if (category) query.category = category;
  if (flavor) query.flavor = flavor;
  if (featured === 'true') query.featured = true;
  if (bestseller === 'true') query.bestseller = true;
  if (inStock === 'true') query.stock = { $gt: 0 };
  if (minPrice || maxPrice) {
    query.$or = [
      { discountPrice: { ...(minPrice && { $gte: Number(minPrice) }), ...(maxPrice && { $lte: Number(maxPrice) }) } },
      { price: { ...(minPrice && { $gte: Number(minPrice) }), ...(maxPrice && { $lte: Number(maxPrice) }) } },
    ];
  }
  if (search) {
    query.$text = { $search: search };
  }

  const sortOptions = {
    'price-asc': { discountPrice: 1, price: 1 },
    'price-desc': { discountPrice: -1, price: -1 },
    'rating': { rating: -1 },
    'bestseller': { soldCount: -1 },
    'newest': { createdAt: -1 },
  };

  const sortBy = sortOptions[sort] || { createdAt: -1 };
  const skip = (Number(page) - 1) * Number(limit);

  const [products, total] = await Promise.all([
    Product.find(query).sort(sortBy).skip(skip).limit(Number(limit)).select('-reviews'),
    Product.countDocuments(query),
  ]);

  res.json({
    success: true,
    products,
    pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)), limit: Number(limit) },
  });
};

exports.getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true }).populate('reviews.user', 'name avatar');
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, product });
};

exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('reviews.user', 'name avatar');
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, product });
};

exports.getFeaturedProducts = async (req, res) => {
  const products = await Product.find({ isActive: true, featured: true }).limit(8).select('-reviews');
  res.json({ success: true, products });
};

exports.getBestSellers = async (req, res) => {
  const products = await Product.find({ isActive: true, bestseller: true }).sort({ soldCount: -1 }).limit(8).select('-reviews');
  res.json({ success: true, products });
};

exports.createReview = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  const alreadyReviewed = product.reviews.find((r) => r.user.toString() === req.user._id.toString());
  if (alreadyReviewed) {
    return res.status(400).json({ success: false, message: 'You have already reviewed this product' });
  }

  const review = { user: req.user._id, name: req.user.name, rating: Number(req.body.rating), comment: req.body.comment };
  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  product.rating = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;
  await product.save();

  res.status(201).json({ success: true, message: 'Review added successfully' });
};

exports.getSimilarProducts = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  const similar = await Product.find({
    _id: { $ne: product._id },
    isActive: true,
    $or: [{ category: product.category }, { flavor: product.flavor }],
  }).limit(4).select('-reviews');

  res.json({ success: true, products: similar });
};

exports.adminGetProducts = async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const query = search ? { $text: { $search: search } } : {};
  const skip = (Number(page) - 1) * Number(limit);
  const [products, total] = await Promise.all([
    Product.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Product.countDocuments(query),
  ]);
  res.json({ success: true, products, pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) } });
};

exports.adminCreateProduct = async (req, res) => {
  const productData = { ...req.body };

  if (req.files && req.files.length > 0) {
    const uploadPromises = req.files.map((file) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'makhana-store/products', transformation: [{ width: 800, height: 800, crop: 'fill', quality: 'auto' }] },
          (error, result) => {
            if (error) reject(error);
            else resolve({ url: result.secure_url, publicId: result.public_id });
          }
        );
        stream.end(file.buffer);
      });
    });
    productData.images = await Promise.all(uploadPromises);
  }

  if (productData.nutritionFacts && typeof productData.nutritionFacts === 'string') {
    productData.nutritionFacts = JSON.parse(productData.nutritionFacts);
  }
  if (productData.ingredients && typeof productData.ingredients === 'string') {
    productData.ingredients = JSON.parse(productData.ingredients);
  }
  if (productData.tags && typeof productData.tags === 'string') {
    productData.tags = JSON.parse(productData.tags);
  }

  const product = await Product.create(productData);
  res.status(201).json({ success: true, product });
};

exports.adminUpdateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  const updateData = { ...req.body };

  if (req.files && req.files.length > 0) {
    const uploadPromises = req.files.map((file) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'makhana-store/products', transformation: [{ width: 800, height: 800, crop: 'fill', quality: 'auto' }] },
          (error, result) => {
            if (error) reject(error);
            else resolve({ url: result.secure_url, publicId: result.public_id });
          }
        );
        stream.end(file.buffer);
      });
    });
    const newImages = await Promise.all(uploadPromises);
    updateData.images = [...(product.images || []), ...newImages];
  }

  if (updateData.nutritionFacts && typeof updateData.nutritionFacts === 'string') {
    updateData.nutritionFacts = JSON.parse(updateData.nutritionFacts);
  }
  if (updateData.ingredients && typeof updateData.ingredients === 'string') {
    updateData.ingredients = JSON.parse(updateData.ingredients);
  }

  const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
  res.json({ success: true, product: updated });
};

exports.adminDeleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  if (product.images && product.images.length > 0) {
    for (const img of product.images) {
      if (img.publicId) {
        await cloudinary.uploader.destroy(img.publicId).catch(() => {});
      }
    }
  }

  await product.deleteOne();
  res.json({ success: true, message: 'Product deleted successfully' });
};
