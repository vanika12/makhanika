import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft, FiCheck, FiPackage, FiTruck, FiHome, FiClock } from 'react-icons/fi';
import { orderAPI } from '../services/api';
import { formatPrice, formatDate, getOrderStatusColor } from '../utils/helpers';
import { PageLoader } from '../components/ui/LoadingSpinner';

const STATUS_STEPS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

function StatusStep({ status, currentStatus, label, icon: Icon }) {
  const steps = STATUS_STEPS;
  const currentIndex = steps.indexOf(currentStatus);
  const stepIndex = steps.indexOf(status);
  const isDone = stepIndex <= currentIndex;
  const isActive = stepIndex === currentIndex;

  return (
    <div className="flex flex-col items-center gap-2 flex-1">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isDone ? 'bg-forest-500 text-white' : 'bg-cream-200 text-brown-700/40'} ${isActive ? 'ring-4 ring-forest-500/20' : ''}`}>
        {isDone && !isActive ? <FiCheck size={16} /> : <Icon size={16} />}
      </div>
      <p className={`text-xs font-medium text-center ${isDone ? 'text-forest-600' : 'text-brown-700/40'}`}>{label}</p>
    </div>
  );
}

export default function OrderDetail() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: () => orderAPI.getById(id).then((r) => r.data),
  });

  if (isLoading) return <PageLoader />;
  if (!data?.order) return (
    <div className="page-container py-24 text-center">
      <h2 className="section-title mb-4">Order Not Found</h2>
      <Link to="/dashboard/orders" className="btn-primary">Back to Orders</Link>
    </div>
  );

  const order = data.order;
  const isCancelled = order.orderStatus === 'cancelled';

  return (
    <>
      <Helmet><title>Order #{order._id.slice(-8).toUpperCase()} — MakhanaVerse</title></Helmet>
      <div className="page-container py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/dashboard" className="text-brown-700/50 hover:text-gold-600 transition-colors flex items-center gap-1.5 text-sm">
            <FiArrowLeft size={14} /> Back to Dashboard
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Status */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-semibold text-lg text-brown-900">Order Status</h2>
                <span className={`badge ${getOrderStatusColor(order.orderStatus)} capitalize`}>{order.orderStatus}</span>
              </div>
              {!isCancelled && (
                <div className="flex items-start relative">
                  <div className="absolute top-5 left-0 right-0 h-0.5 bg-cream-200 z-0 mx-5" />
                  {[
                    { status: 'pending', label: 'Order Placed', icon: FiClock },
                    { status: 'confirmed', label: 'Confirmed', icon: FiCheck },
                    { status: 'processing', label: 'Processing', icon: FiPackage },
                    { status: 'shipped', label: 'Shipped', icon: FiTruck },
                    { status: 'delivered', label: 'Delivered', icon: FiHome },
                  ].map((step) => (
                    <StatusStep key={step.status} {...step} currentStatus={order.orderStatus} />
                  ))}
                </div>
              )}
              {order.trackingId && (
                <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                  <p className="text-sm text-blue-700 font-medium">Tracking ID: <span className="font-mono">{order.trackingId}</span></p>
                  {order.trackingUrl && <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">Track Shipment →</a>}
                </div>
              )}
            </div>

            {/* Items */}
            <div className="card p-5">
              <h3 className="font-display font-semibold text-brown-900 mb-4">Order Items</h3>
              <div className="space-y-3">
                {order.orderItems?.map((item) => (
                  <div key={item._id} className="flex gap-4 items-center">
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover border border-cream-200" />
                    <div className="flex-1">
                      <p className="font-medium text-brown-900 text-sm">{item.name}</p>
                      <p className="text-xs text-brown-700/50">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-brown-900 text-sm">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="card p-5">
              <h3 className="font-display font-semibold text-brown-900 mb-3">Shipping Address</h3>
              <div className="text-sm text-brown-700/70 space-y-1">
                <p className="font-medium text-brown-900">{order.shippingAddress?.name}</p>
                <p>{order.shippingAddress?.phone}</p>
                <p>{order.shippingAddress?.addressLine1}</p>
                {order.shippingAddress?.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} — {order.shippingAddress?.pincode}</p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="card p-5">
              <h3 className="font-display font-semibold text-lg text-brown-900 mb-4">Order Summary</h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-brown-700/70"><span>Order Date</span><span>{formatDate(order.createdAt)}</span></div>
                <div className="flex justify-between text-brown-700/70"><span>Payment</span><span className="capitalize">{order.paymentMethod}</span></div>
                <div className="flex justify-between text-brown-700/70"><span>Payment Status</span><span className={order.isPaid ? 'text-forest-600 font-medium' : 'text-yellow-600'}>
                  {order.isPaid ? 'Paid' : 'Pending'}
                </span></div>
                <div className="border-t border-cream-200 pt-2.5 space-y-2">
                  <div className="flex justify-between text-brown-700/70"><span>Items</span><span>{formatPrice(order.itemsPrice)}</span></div>
                  {order.discountAmount > 0 && <div className="flex justify-between text-forest-600"><span>Discount</span><span>-{formatPrice(order.discountAmount)}</span></div>}
                  <div className="flex justify-between text-brown-700/70"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : formatPrice(order.shippingPrice)}</span></div>
                  <div className="flex justify-between text-brown-700/70"><span>Tax</span><span>{formatPrice(order.taxPrice)}</span></div>
                  <div className="flex justify-between font-bold text-brown-900 text-base border-t border-cream-200 pt-2"><span>Total</span><span>{formatPrice(order.totalAmount)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
