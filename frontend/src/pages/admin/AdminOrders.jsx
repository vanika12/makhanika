import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { FiEye, FiX, FiChevronDown } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { orderAPI } from '../../services/api';
import { formatPrice, formatDate, getOrderStatusColor } from '../../utils/helpers';

const ORDER_STATUSES = ['pending','confirmed','processing','shipped','delivered','cancelled','refunded'];

export default function AdminOrders() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updateForm, setUpdateForm] = useState({ orderStatus: '', trackingId: '', trackingUrl: '', note: '' });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-orders', page, statusFilter],
    queryFn: () => orderAPI.adminGetAll({ page, limit: 15, status: statusFilter }).then((r) => r.data),
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }) => orderAPI.adminUpdateStatus(id, data),
    onSuccess: () => { qc.invalidateQueries(['admin-orders']); toast.success('Order status updated!'); setSelectedOrder(null); },
    onError: (err) => toast.error(err?.message || 'Update failed'),
  });

  const openOrder = (order) => {
    setSelectedOrder(order);
    setUpdateForm({ orderStatus: order.orderStatus, trackingId: order.trackingId || '', trackingUrl: order.trackingUrl || '', note: '' });
  };

  return (
    <div className="space-y-5">
      <div className="flex gap-3 items-center">
        <div className="relative">
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className="input-field appearance-none pr-8 py-2.5 text-sm min-w-[160px]">
            <option value="">All Statuses</option>
            {ORDER_STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
          </select>
          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-700/50 pointer-events-none" size={14} />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream-200 bg-cream-50">
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Order ID</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Customer</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Date</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Amount</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Payment</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Status</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {isLoading ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>{Array.from({ length: 7 }).map((_, j) => <td key={j} className="py-3 px-4"><div className="skeleton h-4 rounded" /></td>)}</tr>
              )) : data?.orders?.map((order) => (
                <tr key={order._id} className="hover:bg-cream-50 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-brown-700/70">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-brown-900">{order.user?.name || 'Guest'}</p>
                    <p className="text-xs text-brown-700/50">{order.user?.email || order.guestEmail}</p>
                  </td>
                  <td className="py-3 px-4 text-brown-700/70">{formatDate(order.createdAt)}</td>
                  <td className="py-3 px-4 font-semibold text-brown-900">{formatPrice(order.totalAmount)}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${order.isPaid ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                      {order.isPaid ? 'Paid' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`badge ${getOrderStatusColor(order.orderStatus)} capitalize`}>{order.orderStatus}</span>
                  </td>
                  <td className="py-3 px-4">
                    <button onClick={() => openOrder(order)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                      <FiEye size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data?.pagination?.pages > 1 && (
          <div className="flex justify-end items-center gap-2 p-4 border-t border-cream-100">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40">Previous</button>
            <span className="text-sm text-brown-700/60">Page {page} of {data.pagination.pages}</span>
            <button onClick={() => setPage(p => p + 1)} disabled={page === data.pagination.pages} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40">Next</button>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-brown-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between p-5 border-b border-cream-200">
                <h2 className="font-display font-semibold text-brown-900">Order #{selectedOrder._id.slice(-8).toUpperCase()}</h2>
                <button onClick={() => setSelectedOrder(null)} className="text-brown-700/40 hover:text-brown-900">
                  <FiX size={20} />
                </button>
              </div>
              <div className="p-5 space-y-4 overflow-y-auto max-h-[70vh]">
                {/* Items */}
                <div>
                  <p className="text-xs font-semibold text-brown-700/60 uppercase tracking-wide mb-2">Items</p>
                  {selectedOrder.orderItems?.map((item) => (
                    <div key={item._id} className="flex items-center gap-3 py-2 border-b border-cream-100 last:border-0">
                      <img src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-brown-900">{item.name}</p>
                        <p className="text-xs text-brown-700/50">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                {/* Totals */}
                <div className="text-sm space-y-1.5 bg-cream-50 rounded-xl p-3">
                  <div className="flex justify-between text-brown-700/60"><span>Items</span><span>{formatPrice(selectedOrder.itemsPrice)}</span></div>
                  <div className="flex justify-between text-brown-700/60"><span>Shipping</span><span>{formatPrice(selectedOrder.shippingPrice)}</span></div>
                  <div className="flex justify-between font-bold text-brown-900 border-t border-cream-200 pt-1.5"><span>Total</span><span>{formatPrice(selectedOrder.totalAmount)}</span></div>
                </div>
                {/* Update Status */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-brown-700/60 uppercase tracking-wide">Update Status</p>
                  <div>
                    <label className="label text-xs">Order Status</label>
                    <select value={updateForm.orderStatus} onChange={(e) => setUpdateForm({ ...updateForm, orderStatus: e.target.value })} className="input-field text-sm">
                      {ORDER_STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label text-xs">Tracking ID</label>
                    <input value={updateForm.trackingId} onChange={(e) => setUpdateForm({ ...updateForm, trackingId: e.target.value })} className="input-field text-sm" placeholder="Optional" />
                  </div>
                  <div>
                    <label className="label text-xs">Note</label>
                    <input value={updateForm.note} onChange={(e) => setUpdateForm({ ...updateForm, note: e.target.value })} className="input-field text-sm" placeholder="Optional note" />
                  </div>
                  <button onClick={() => updateMut.mutate({ id: selectedOrder._id, data: updateForm })} disabled={updateMut.isPending} className="btn-primary w-full justify-center text-sm">
                    {updateMut.isPending ? 'Updating...' : 'Update Order'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
