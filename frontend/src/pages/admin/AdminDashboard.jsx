import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiUsers, FiPackage, FiTrendingUp, FiClock, FiCheck } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { orderAPI, productAPI, userAPI } from '../../services/api';
import { formatPrice, formatDate, getOrderStatusColor } from '../../utils/helpers';

function StatCard({ icon: Icon, label, value, color, trend }) {
  return (
    <motion.div whileHover={{ y: -2 }} className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-brown-700/60 font-medium">{label}</p>
          <p className="text-2xl font-display font-bold text-brown-900 mt-1">{value}</p>
          {trend && <p className="text-xs text-forest-600 mt-1 font-medium">{trend}</p>}
        </div>
        <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const { data: analyticsData, isLoading } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: () => orderAPI.adminGetAnalytics().then((r) => r.data),
  });

  const { data: productsData } = useQuery({
    queryKey: ['admin-products-count'],
    queryFn: () => productAPI.adminGetAll({ limit: 1 }).then((r) => r.data),
  });

  const { data: usersData } = useQuery({
    queryKey: ['admin-users-count'],
    queryFn: () => userAPI.adminGetAll({ limit: 1 }).then((r) => r.data),
  });

  const analytics = analyticsData?.analytics;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FiShoppingBag} label="Total Revenue" value={isLoading ? '—' : formatPrice(analytics?.totalRevenue || 0)} color="bg-gold-500" trend="From paid orders" />
        <StatCard icon={FiPackage} label="Total Orders" value={analytics?.totalOrders || '—'} color="bg-blue-500" />
        <StatCard icon={FiClock} label="Pending Orders" value={analytics?.pendingOrders || '—'} color="bg-yellow-500" />
        <StatCard icon={FiUsers} label="Total Users" value={usersData?.pagination?.total || '—'} color="bg-forest-500" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-brown-900">Recent Orders</h3>
            <Link to="/admin/orders" className="text-xs text-gold-600 hover:text-gold-700 font-medium">View All →</Link>
          </div>
          <div className="space-y-3">
            {analytics?.recentOrders?.map((order) => (
              <div key={order._id} className="flex items-center gap-3 py-2 border-b border-cream-100 last:border-0">
                <div className="w-8 h-8 bg-cream-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FiShoppingBag size={14} className="text-brown-700/50" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brown-900 truncate">
                    {order.user?.name || order.guestEmail || 'Guest'}
                  </p>
                  <p className="text-xs text-brown-700/50">{formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-brown-900">{formatPrice(order.totalAmount)}</p>
                  <span className={`badge ${getOrderStatusColor(order.orderStatus)} capitalize text-[10px]`}>{order.orderStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="card p-5">
          <h3 className="font-display font-semibold text-brown-900 mb-4">Monthly Revenue</h3>
          <div className="space-y-3">
            {analytics?.monthlyRevenue?.slice(-6).map((month, i) => {
              const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
              const maxRevenue = Math.max(...(analytics?.monthlyRevenue?.map(m => m.revenue) || [1]));
              const pct = (month.revenue / maxRevenue) * 100;
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-brown-700/60 w-8 flex-shrink-0">{monthNames[month._id.month - 1]}</span>
                  <div className="flex-1 h-2 bg-cream-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gold-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-brown-900 w-20 text-right">{formatPrice(month.revenue)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
