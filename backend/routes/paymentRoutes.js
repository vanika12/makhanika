const express = require('express');
const router = express.Router();
const { createRazorpayOrder, verifyRazorpayPayment, getRazorpayKey } = require('../controllers/paymentController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');

router.get('/razorpay-key', getRazorpayKey);
router.post('/create-razorpay-order', optionalAuth, createRazorpayOrder);
router.post('/verify-razorpay-payment', optionalAuth, verifyRazorpayPayment);

module.exports = router;
