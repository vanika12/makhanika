const express = require('express');
const router = express.Router();
const {
  createOrder, getMyOrders, getOrderById, validateCoupon,
  adminGetOrders, adminUpdateOrderStatus, adminGetAnalytics,
} = require('../controllers/orderController');
const { protect, adminOnly, optionalAuth } = require('../middleware/authMiddleware');

router.post('/', optionalAuth, createOrder);
router.post('/validate-coupon', validateCoupon);
router.get('/my-orders', protect, getMyOrders);
router.get('/:id', protect, getOrderById);

router.get('/admin/all', protect, adminOnly, adminGetOrders);
router.get('/admin/analytics', protect, adminOnly, adminGetAnalytics);
router.put('/admin/:id/status', protect, adminOnly, adminUpdateOrderStatus);

module.exports = router;
