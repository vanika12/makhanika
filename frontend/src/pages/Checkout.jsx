import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiLock, FiCheck, FiMapPin } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useCart } from '../hooks/useCart';
import { orderAPI, paymentAPI } from '../services/api';
import { formatPrice } from '../utils/helpers';

const STATES = ['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Maharashtra','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal','Other'];

export default function Checkout() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { items, total, SHIPPING, TAX, grandTotal, discount, coupon, clear } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [loading, setLoading] = useState(false);
  const [savedAddressOpen, setSavedAddressOpen] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    }
  });

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const loadScript = (src) => new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  const handleRazorpayPayment = async (order) => {
    const loaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
    if (!loaded) { toast.error('Payment gateway failed to load'); return; }

    const { data: rpData } = await paymentAPI.createRazorpayOrder(order._id);

    return new Promise((resolve, reject) => {
      const options = {
        key: rpData.key,
        amount: rpData.amount,
        currency: rpData.currency,
        name: 'MakhanaVerse',
        description: `Order #${order._id}`,
        order_id: rpData.razorpayOrderId,
        prefill: { name: user?.name || order.shippingAddress.name, email: user?.email, contact: order.shippingAddress.phone },
        theme: { color: '#D4A843' },
        handler: async (response) => {
          try {
            await paymentAPI.verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: order._id,
            });
            resolve(true);
          } catch { reject(new Error('Payment verification failed')); }
        },
        modal: { ondismiss: () => reject(new Error('Payment cancelled')) },
      };
      new window.Razorpay(options).open();
    });
  };

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const orderPayload = {
        orderItems: items.map((i) => ({ product: i._id, quantity: i.quantity })),
        shippingAddress: {
          name: formData.name,
          phone: formData.phone,
          addressLine1: formData.addressLine1,
          addressLine2: formData.addressLine2,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          country: 'India',
        },
        paymentMethod,
        couponCode: coupon?.code,
        guestEmail: !isAuthenticated ? formData.email : undefined,
      };

      const { data: orderData } = await orderAPI.create(orderPayload);
      const order = orderData.order;

      if (paymentMethod === 'razorpay') {
        await handleRazorpayPayment(order);
        toast.success('Payment successful! 🎉');
      } else {
        toast.success('Order placed successfully!');
      }

      clear();
      navigate(`/order/${order._id}`);
    } catch (err) {
      if (err?.message === 'Payment cancelled') {
        toast.info('Payment was cancelled. Your order is saved.');
      } else {
        toast.error(err?.message || 'Failed to place order');
      }
    } finally {
      setLoading(false);
    }
  };

  const fillSavedAddress = (addr) => {
    setValue('name', addr.name);
    setValue('phone', addr.phone);
    setValue('addressLine1', addr.addressLine1);
    setValue('addressLine2', addr.addressLine2 || '');
    setValue('city', addr.city);
    setValue('state', addr.state);
    setValue('pincode', addr.pincode);
    setSavedAddressOpen(false);
  };

  return (
    <>
      <Helmet><title>Checkout — MakhanaVerse</title></Helmet>
      <div className="page-container py-10">
        <div className="flex items-center gap-2 mb-8">
          <FiLock className="text-gold-500" size={18} />
          <h1 className="font-display font-bold text-2xl text-brown-900">Secure Checkout</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left — Shipping + Payment */}
            <div className="lg:col-span-2 space-y-6">
              {/* Saved Addresses */}
              {isAuthenticated && user?.addresses?.length > 0 && (
                <div className="card p-5">
                  <button type="button" onClick={() => setSavedAddressOpen(!savedAddressOpen)} className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2 font-semibold text-brown-900">
                      <FiMapPin size={16} className="text-gold-500" />
                      Use Saved Address
                    </div>
                    <span className="text-gold-600 text-sm">{savedAddressOpen ? 'Cancel' : 'Select'}</span>
                  </button>
                  {savedAddressOpen && (
                    <div className="mt-4 space-y-2">
                      {user.addresses.map((addr) => (
                        <button key={addr._id} type="button" onClick={() => fillSavedAddress(addr)} className="w-full text-left p-3 border border-cream-200 rounded-xl hover:border-gold-400 transition-colors text-sm">
                          <p className="font-medium text-brown-900">{addr.name} — {addr.phone}</p>
                          <p className="text-brown-700/60">{addr.addressLine1}, {addr.city}, {addr.state} — {addr.pincode}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Shipping Details */}
              <div className="card p-5">
                <h2 className="font-display font-semibold text-lg text-brown-900 mb-5">Shipping Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Full Name *</label>
                    <input {...register('name', { required: 'Name is required' })} className="input-field" placeholder="Rahul Sharma" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="label">Email *</label>
                    <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })} className="input-field" placeholder="rahul@example.com" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="label">Phone *</label>
                    <input {...register('phone', { required: 'Phone is required', minLength: { value: 10, message: 'Invalid phone' } })} className="input-field" placeholder="9876543210" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label">Address Line 1 *</label>
                    <input {...register('addressLine1', { required: 'Address is required' })} className="input-field" placeholder="House No., Street, Area" />
                    {errors.addressLine1 && <p className="text-red-500 text-xs mt-1">{errors.addressLine1.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label">Address Line 2</label>
                    <input {...register('addressLine2')} className="input-field" placeholder="Landmark, Colony (optional)" />
                  </div>
                  <div>
                    <label className="label">City *</label>
                    <input {...register('city', { required: 'City is required' })} className="input-field" placeholder="New Delhi" />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="label">State *</label>
                    <select {...register('state', { required: 'State is required' })} className="input-field">
                      <option value="">Select State</option>
                      {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
                  </div>
                  <div>
                    <label className="label">Pincode *</label>
                    <input {...register('pincode', { required: 'Pincode is required', minLength: { value: 6, message: 'Invalid pincode' } })} className="input-field" placeholder="110001" maxLength={6} />
                    {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode.message}</p>}
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card p-5">
                <h2 className="font-display font-semibold text-lg text-brown-900 mb-5">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { value: 'razorpay', label: 'Pay Online (Razorpay)', desc: 'UPI, Cards, Net Banking, Wallets', icon: '💳' },
                    { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives', icon: '💵' },
                  ].map((method) => (
                    <label key={method.value} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === method.value ? 'border-gold-500 bg-gold-50' : 'border-cream-200 hover:border-cream-300'}`}>
                      <input type="radio" value={method.value} checked={paymentMethod === method.value} onChange={(e) => setPaymentMethod(e.target.value)} className="sr-only" />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${paymentMethod === method.value ? 'border-gold-500 bg-gold-500' : 'border-cream-300'}`}>
                        {paymentMethod === method.value && <FiCheck size={11} className="text-white" />}
                      </div>
                      <span className="text-xl">{method.icon}</span>
                      <div>
                        <p className="font-semibold text-brown-900">{method.label}</p>
                        <p className="text-xs text-brown-700/60">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Summary */}
            <div>
              <div className="card p-5 sticky top-24">
                <h3 className="font-display font-semibold text-lg text-brown-900 mb-4">Order Summary</h3>
                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={item._id} className="flex gap-3 items-center">
                      <img src={item.images?.[0]?.url || ''} alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-cream-200" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-brown-900 truncate">{item.name}</p>
                        <p className="text-xs text-brown-700/50">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-brown-900 flex-shrink-0">{formatPrice((item.discountPrice || item.price) * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5 text-sm border-t border-cream-200 pt-4">
                  <div className="flex justify-between text-brown-700/70"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
                  {discount > 0 && <div className="flex justify-between text-forest-600"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
                  <div className="flex justify-between text-brown-700/70"><span>Shipping</span><span>{SHIPPING === 0 ? <span className="text-forest-600 font-medium">Free</span> : formatPrice(SHIPPING)}</span></div>
                  <div className="flex justify-between text-brown-700/70"><span>GST (5%)</span><span>{formatPrice(TAX)}</span></div>
                  <div className="flex justify-between font-bold text-brown-900 text-base border-t border-cream-200 pt-2.5"><span>Total</span><span>{formatPrice(grandTotal)}</span></div>
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full mt-5 justify-center text-base py-4"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    <>
                      <FiLock size={16} />
                      {paymentMethod === 'razorpay' ? `Pay ${formatPrice(grandTotal)}` : 'Place Order'}
                    </>
                  )}
                </motion.button>
                <p className="text-center text-xs text-brown-700/40 mt-3">🔒 Secured by 256-bit SSL encryption</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
