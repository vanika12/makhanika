const express = require('express');
const router = express.Router();
const {
  updateProfile, updateAvatar, addAddress, updateAddress, deleteAddress,
  toggleWishlist, getWishlist, adminGetUsers, adminUpdateUser,
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.put('/profile', protect, updateProfile);
router.put('/avatar', protect, upload.single('avatar'), updateAvatar);
router.get('/wishlist', protect, getWishlist);
router.put('/wishlist/:productId', protect, toggleWishlist);
router.post('/addresses', protect, addAddress);
router.put('/addresses/:addressId', protect, updateAddress);
router.delete('/addresses/:addressId', protect, deleteAddress);

router.get('/admin/all', protect, adminOnly, adminGetUsers);
router.put('/admin/:id', protect, adminOnly, adminUpdateUser);

module.exports = router;
