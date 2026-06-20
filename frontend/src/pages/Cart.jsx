import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiTag, FiX, FiShoppingBag } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useCart } from '../hooks/useCart';
import { applyCoupon, removeCoupon } from '../redux/slices/cartSlice';
import { orderAPI } from '../services/api';
import { formatPrice } from '../utils/helpers';

const MAKHANA_IMG = '/images/makhana-product.svg';

function getItemImage(item) {
  try {
    return item?.images?.[0]?.url || MAKHANA_IMG;
  } catch {
    return MAKHANA_IMG;
  }
}

function getItemPrice(item) {
  const price = item?.discountPrice || item?.price || 0;
  const qty = item?.quantity || 1;
  return price * qty;
}

export default function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total, SHIPPING, TAX, grandTotal, discount, coupon, remove, updateQty } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    try {
      const { data } = await orderAPI.validateCoupon({ code: couponInput, cartTotal: total });
      dispatch(applyCoupon({ coupon: data.coupon, discount: data.discount }));
      toast.success(`Coupon applied! You save ${formatPrice(data.discount)}`);
      setCouponInput('');
    } catch (err) {
      toast.error(err?.message || 'Invalid coupon code');
    } finally {
      setCouponLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="page-container py-24 flex flex-col items-center justify-center text-center">
        <Helmet><title>Cart — MakhanaVerse</title></Helmet>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
          <div className="w-24 h-24 bg-cream-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiShoppingBag size={36} className="text-brown-700/40" />
          </div>
          <h2 className="font-display font-bold text-2xl text-brown-900 mb-2">Your cart is empty</h2>
          <p className="text-brown-700/60 mb-8">Add some delicious makhana to get started!</p>
          <Link to="/shop" className="btn-primary">
            <FiShoppingBag size={16} /> Shop Now
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <Helmet><title>Cart ({items.length}) — MakhanaVerse</title></Helmet>
      <div className="page-container py-10">
        <h1 className="font-display font-bold text-3xl text-brown-900 mb-8">
          Shopping Cart{' '}
          <span className="text-brown-700/40 text-xl">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl shadow-card p-4 flex gap-4"
                >
                  <Link to={`/product/${item.slug || ''}`} className="flex-shrink-0">
                    <img
                      src={getItemImage(item)}
                      alt={item.name || 'Product'}
                      className="w-20 h-20 rounded-xl object-cover bg-cream-100"
                      onError={(e) => { e.target.src = MAKHANA_IMG; }}
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.slug || ''}`}
                          className="font-display font-semibold text-brown-900 hover:text-gold-600 transition-colors line-clamp-1 block"
                        >
                          {item.name}
                        </Link>
                        {item.weight && (
                          <p className="text-xs text-brown-700/50 mt-0.5">{item.weight}</p>
                        )}
                      </div>
                      <button
                        onClick={() => remove(item._id)}
                        className="text-brown-700/40 hover:text-red-500 transition-colors flex-shrink-0 p-1"
                        aria-label="Remove item"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                      {/* Quantity controls */}
                      <div className="flex items-center border border-cream-300 rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQty(item._id, (item.quantity || 1) - 1)}
                          className="px-2.5 py-1.5 hover:bg-cream-100 transition-colors text-brown-800"
                          aria-label="Decrease quantity"
                        >
                          <FiMinus size={12} />
                        </button>
                        <span className="px-3 text-sm font-semibold text-brown-900 min-w-[2rem] text-center">
                          {item.quantity || 1}
                        </span>
                        <button
                          onClick={() => updateQty(item._id, (item.quantity || 1) + 1)}
                          disabled={(item.quantity || 1) >= (item.stock || 99)}
                          className="px-2.5 py-1.5 hover:bg-cream-100 transition-colors text-brown-800 disabled:opacity-40 disabled:cursor-not-allowed"
                          aria-label="Increase quantity"
                        >
                          <FiPlus size={12} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="font-bold text-brown-900">
                          {formatPrice(getItemPrice(item))}
                        </p>
                        {item.discountPrice && item.price && item.discountPrice < item.price && (
                          <p className="text-xs text-brown-700/40 line-through">
                            {formatPrice(item.price * (item.quantity || 1))}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-card p-5 sticky top-24">
              <h3 className="font-display font-semibold text-lg text-brown-900 mb-5">Order Summary</h3>

              {/* Coupon */}
              <div className="mb-5">
                {coupon ? (
                  <div className="flex items-center justify-between bg-forest-500/10 border border-forest-500/20 rounded-xl p-3">
                    <div className="flex items-center gap-2 text-forest-600 text-sm font-medium">
                      <FiTag size={14} />
                      <span>{coupon.code} — {formatPrice(discount)} off</span>
                    </div>
                    <button
                      onClick={() => dispatch(removeCoupon())}
                      className="text-forest-600/60 hover:text-red-500 transition-colors"
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Coupon code"
                      className="input-field flex-1 text-sm py-2.5"
                      onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                    />
                    <button
                      onClick={handleApplyCoupon}
                      disabled={couponLoading || !couponInput.trim()}
                      className="btn-secondary text-sm px-4 py-2.5"
                    >
                      {couponLoading ? '...' : 'Apply'}
                    </button>
                  </div>
                )}
                <p className="text-xs text-brown-700/50 mt-2">Try: WELCOME10 · FLAT50 · FESTIVE20</p>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-brown-700/70">
                  <span>Subtotal ({items.length} {items.length === 1 ? 'item' : 'items'})</span>
                  <span>{formatPrice(total)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-forest-600 font-medium">
                    <span>Coupon Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-brown-700/70">
                  <span>Shipping</span>
                  <span className={SHIPPING === 0 ? 'text-forest-600 font-medium' : ''}>
                    {SHIPPING === 0 ? 'FREE' : formatPrice(SHIPPING)}
                  </span>
                </div>
                <div className="flex justify-between text-brown-700/70">
                  <span>GST (5%)</span>
                  <span>{formatPrice(TAX)}</span>
                </div>
                <div className="border-t border-cream-200 pt-3 flex justify-between font-bold text-brown-900 text-base">
                  <span>Total</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              {/* Shipping nudge */}
              {SHIPPING > 0 && total < 499 && (
                <div className="mt-3 p-3 bg-gold-50 border border-gold-200 rounded-xl">
                  <p className="text-xs text-gold-700 font-medium">
                    Add {formatPrice(499 - total)} more for FREE shipping!
                  </p>
                  <div className="mt-1.5 h-1.5 bg-gold-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gold-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((total / 499) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {SHIPPING === 0 && (
                <p className="text-xs text-forest-600 font-medium mt-3 flex items-center gap-1">
                  ✓ You qualify for free shipping!
                </p>
              )}

              <button
                onClick={() => navigate('/checkout')}
                className="btn-primary w-full mt-5 justify-center"
              >
                Proceed to Checkout <FiArrowRight size={16} />
              </button>

              <Link to="/shop" className="btn-ghost w-full mt-2 justify-center text-sm text-brown-700/60">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
