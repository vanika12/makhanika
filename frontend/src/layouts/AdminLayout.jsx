import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGrid, FiPackage, FiShoppingBag, FiUsers, FiBarChart2, FiLogOut, FiMenu, FiX, FiHome } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { clearCart } from '../redux/slices/cartSlice';

const navItems = [
  { icon: FiBarChart2, label: 'Dashboard', path: '/admin' },
  { icon: FiPackage, label: 'Products', path: '/admin/products' },
  { icon: FiShoppingBag, label: 'Orders', path: '/admin/orders' },
  { icon: FiUsers, label: 'Users', path: '/admin/users' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-cream-100 overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 72 }}
        transition={{ duration: 0.2 }}
        className="bg-brown-900 flex flex-col overflow-hidden flex-shrink-0"
      >
        {/* Logo */}
        <div className="p-4 border-b border-brown-800 flex items-center justify-between">
          {sidebarOpen && (
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gold-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-display font-bold text-white text-sm">Admin</span>
            </Link>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-cream-300 hover:text-white transition-colors ml-auto">
            {sidebarOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {navItems.map(({ icon: Icon, label, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${active ? 'bg-gold-500 text-white shadow-gold' : 'text-cream-300 hover:bg-brown-800 hover:text-white'}`}
              >
                <Icon size={18} className="flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-brown-800 space-y-1">
          <Link to="/" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-cream-300 hover:bg-brown-800 hover:text-white transition-all duration-200`}>
            <FiHome size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">View Site</span>}
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-200">
            <FiLogOut size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-cream-200 px-6 py-3.5 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="font-display font-semibold text-brown-900 text-lg">
              {navItems.find((n) => n.path === location.pathname)?.label || 'Admin Panel'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-brown-900">{user?.name}</p>
              <p className="text-xs text-brown-700/50">Administrator</p>
            </div>
            <div className="w-9 h-9 bg-gold-gradient rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-sm">{user?.name?.[0]?.toUpperCase()}</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
