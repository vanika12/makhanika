const express = require('express');
const router = express.Router();
const {
  getProducts, getProductBySlug, getProductById, getFeaturedProducts, getBestSellers,
  createReview, getSimilarProducts, adminGetProducts, adminCreateProduct, adminUpdateProduct, adminDeleteProduct,
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/bestsellers', getBestSellers);
router.get('/slug/:slug', getProductBySlug);

// Admin routes must come before /:id so Express doesn't treat "admin" as an id param
router.get('/admin/all', protect, adminOnly, adminGetProducts);
router.post('/admin/create', protect, adminOnly, upload.array('images', 5), adminCreateProduct);
router.put('/admin/:id', protect, adminOnly, upload.array('images', 5), adminUpdateProduct);
router.delete('/admin/:id', protect, adminOnly, adminDeleteProduct);

router.get('/:id', getProductById);
router.get('/:id/similar', getSimilarProducts);
router.post('/:id/reviews', protect, createReview);

module.exports = router;
