const User = require('../models/User');
const cloudinary = require('../config/cloudinary');

exports.updateProfile = async (req, res) => {
  const { name, phone } = req.body;
  const user = await User.findByIdAndUpdate(req.user._id, { name, phone }, { new: true, runValidators: true });
  res.json({ success: true, user });
};

exports.updateAvatar = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'Please upload an image' });

  const user = await User.findById(req.user._id);

  if (user.avatar && user.avatar.includes('cloudinary')) {
    const publicId = user.avatar.split('/').pop().split('.')[0];
    await cloudinary.uploader.destroy(`makhana-store/avatars/${publicId}`).catch(() => {});
  }

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'makhana-store/avatars', transformation: [{ width: 200, height: 200, crop: 'fill' }] },
      (err, res) => { if (err) reject(err); else resolve(res); }
    );
    stream.end(req.file.buffer);
  });

  user.avatar = result.secure_url;
  await user.save({ validateBeforeSave: false });
  res.json({ success: true, avatar: user.avatar });
};

exports.addAddress = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (req.body.isDefault) {
    user.addresses.forEach((a) => (a.isDefault = false));
  }
  user.addresses.push(req.body);
  await user.save({ validateBeforeSave: false });
  res.status(201).json({ success: true, addresses: user.addresses });
};

exports.updateAddress = async (req, res) => {
  const user = await User.findById(req.user._id);
  const address = user.addresses.id(req.params.addressId);
  if (!address) return res.status(404).json({ success: false, message: 'Address not found' });

  if (req.body.isDefault) {
    user.addresses.forEach((a) => (a.isDefault = false));
  }
  Object.assign(address, req.body);
  await user.save({ validateBeforeSave: false });
  res.json({ success: true, addresses: user.addresses });
};

exports.deleteAddress = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.addresses = user.addresses.filter((a) => a._id.toString() !== req.params.addressId);
  await user.save({ validateBeforeSave: false });
  res.json({ success: true, addresses: user.addresses });
};

exports.toggleWishlist = async (req, res) => {
  const user = await User.findById(req.user._id);
  const productId = req.params.productId;
  const index = user.wishlist.indexOf(productId);

  if (index > -1) {
    user.wishlist.splice(index, 1);
  } else {
    user.wishlist.push(productId);
  }

  await user.save({ validateBeforeSave: false });
  res.json({ success: true, wishlist: user.wishlist });
};

exports.getWishlist = async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist', 'name images price discountPrice rating slug stock');
  res.json({ success: true, wishlist: user.wishlist });
};

exports.adminGetUsers = async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const query = search ? { $or: [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] } : {};
  const skip = (Number(page) - 1) * Number(limit);
  const [users, total] = await Promise.all([
    User.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).select('-password'),
    User.countDocuments(query),
  ]);
  res.json({ success: true, users, pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) } });
};

exports.adminUpdateUser = async (req, res) => {
  const { role, isActive } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { role, isActive }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, user });
};
