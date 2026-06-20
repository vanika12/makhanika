const Order = require('../models/Order');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const { sendEmail, emailTemplates } = require('../utils/email');

const SHIPPING_THRESHOLD = 499;
const SHIPPING_COST = 49;
const TAX_RATE = 0.05;

exports.createOrder = async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, couponCode, guestEmail } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ success: false, message: 'No order items' });
  }

  const productIds = orderItems.map((i) => i.product);
  const products = await Product.find({ _id: { $in: productIds } });

  let itemsPrice = 0;
  const validatedItems = [];

  for (const item of orderItems) {
    const product = products.find((p) => p._id.toString() === item.product);
    if (!product) return res.status(404).json({ success: false, message: `Product not found: ${item.product}` });
    if (product.stock < item.quantity) {
      return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });
    }
    const itemPrice = product.discountPrice || product.price;
    itemsPrice += itemPrice * item.quantity;
    validatedItems.push({
      product: product._id,
      name: product.name,
      image: product.images[0]?.url || '',
      price: itemPrice,
      quantity: item.quantity,
      weight: product.weight,
    });
  }

  let discountAmount = 0;
  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
    if (coupon && coupon.expiryDate > new Date() && coupon.usedCount < coupon.usageLimit && itemsPrice >= coupon.minOrderAmount) {
      if (coupon.discountType === 'percentage') {
        discountAmount = (itemsPrice * coupon.discountValue) / 100;
        if (coupon.maxDiscountAmount) discountAmount = Math.min(discountAmount, coupon.maxDiscountAmount);
      } else {
        discountAmount = coupon.discountValue;
      }
      coupon.usedCount += 1;
      await coupon.save();
    }
  }

  const priceAfterDiscount = itemsPrice - discountAmount;
  const shippingPrice = priceAfterDiscount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const taxPrice = Math.round(priceAfterDiscount * TAX_RATE * 100) / 100;
  const totalAmount = Math.round((priceAfterDiscount + shippingPrice + taxPrice) * 100) / 100;

  const order = await Order.create({
    user: req.user?._id,
    guestEmail,
    orderItems: validatedItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    discountAmount,
    totalAmount,
    couponCode,
  });

  for (const item of validatedItems) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity, soldCount: item.quantity } });
  }

  const emailTo = req.user?.email || guestEmail;
  if (emailTo) {
    sendEmail({ to: emailTo, subject: 'Order Confirmed — MakhanaVerse', html: emailTemplates.orderConfirmation(order) }).catch(() => {});
  }

  res.status(201).json({ success: true, order });
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
};

exports.getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

  if (order.user && order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  res.json({ success: true, order });
};

exports.validateCoupon = async (req, res) => {
  const { code, cartTotal } = req.body;
  const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

  if (!coupon) return res.status(404).json({ success: false, message: 'Invalid coupon code' });
  if (coupon.expiryDate < new Date()) return res.status(400).json({ success: false, message: 'Coupon has expired' });
  if (coupon.usedCount >= coupon.usageLimit) return res.status(400).json({ success: false, message: 'Coupon usage limit reached' });
  if (cartTotal < coupon.minOrderAmount) {
    return res.status(400).json({ success: false, message: `Minimum order amount ₹${coupon.minOrderAmount} required` });
  }

  let discount = 0;
  if (coupon.discountType === 'percentage') {
    discount = (cartTotal * coupon.discountValue) / 100;
    if (coupon.maxDiscountAmount) discount = Math.min(discount, coupon.maxDiscountAmount);
  } else {
    discount = coupon.discountValue;
  }

  res.json({ success: true, discount: Math.round(discount * 100) / 100, coupon: { code: coupon.code, discountType: coupon.discountType, discountValue: coupon.discountValue } });
};

exports.adminGetOrders = async (req, res) => {
  const { page = 1, limit = 20, status } = req.query;
  const query = status ? { orderStatus: status } : {};
  const skip = (Number(page) - 1) * Number(limit);
  const [orders, total] = await Promise.all([
    Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('user', 'name email'),
    Order.countDocuments(query),
  ]);
  res.json({ success: true, orders, pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) } });
};

exports.adminUpdateOrderStatus = async (req, res) => {
  const { orderStatus, trackingId, trackingUrl, note } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

  order.orderStatus = orderStatus;
  if (trackingId) order.trackingId = trackingId;
  if (trackingUrl) order.trackingUrl = trackingUrl;
  if (orderStatus === 'delivered') order.deliveredAt = new Date();
  order.statusHistory.push({ status: orderStatus, note: note || '' });

  await order.save();
  res.json({ success: true, order });
};

exports.adminGetAnalytics = async (req, res) => {
  const [totalOrders, totalRevenue, pendingOrders, deliveredOrders, recentOrders] = await Promise.all([
    Order.countDocuments(),
    Order.aggregate([{ $match: { isPaid: true } }, { $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
    Order.countDocuments({ orderStatus: 'pending' }),
    Order.countDocuments({ orderStatus: 'delivered' }),
    Order.find().sort({ createdAt: -1 }).limit(5).populate('user', 'name email'),
  ]);

  const monthlyRevenue = await Order.aggregate([
    { $match: { isPaid: true, createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) } } },
    { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, revenue: { $sum: '$totalAmount' }, orders: { $sum: 1 } } },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  res.json({
    success: true,
    analytics: {
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      pendingOrders,
      deliveredOrders,
      recentOrders,
      monthlyRevenue,
    },
  });
};
