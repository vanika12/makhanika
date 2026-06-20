import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { FiShoppingCart, FiHeart, FiUser, FiSearch, FiMenu, FiX, FiSun, FiMoon, FiChevronDown } from 'react-icons/fi';
import { selectCartCount } from '../redux/slices/cartSlice';
import { toggleDarkMode, toggleMobileMenu, closeMobileMenu } from '../redux/slices/uiSlice';
import { logout } from '../redux/slices/authSlice';
import { clearCart } from '../redux/slices/cartSlice';
import { clearWishlist } from '../redux/slices/wishlistSlice';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { darkMode, mobileMenuOpen } = useSelector((state) => state.ui);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    dispatch(closeMobileMenu());
    setUserMenuOpen(false);
  }, [location.pathname, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    dispatch(clearWishlist());
    navigate('/');
    setUserMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-card' : 'bg-transparent'}`}>
      <nav className="page-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gold-gradient rounded-xl flex items-center justify-center shadow-gold group-hover:scale-105 transition-transform">
              <span className="text-white font-display font-bold text-lg">M</span>
            </div>
            <div>
              <span className="font-display font-bold text-xl text-brown-900">Makhana<span className="text-gradient-gold">Verse</span></span>
              <p className="text-[9px] text-brown-700/50 tracking-widest uppercase -mt-1 hidden sm:block">Premium Makhana</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${location.pathname === link.path ? 'text-gold-600 bg-gold-50' : 'text-brown-800 hover:text-gold-600 hover:bg-cream-100'}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2.5 rounded-xl hover:bg-cream-200 text-brown-800 transition-colors">
              <FiSearch size={18} />
            </button>

            {/* Dark Mode */}
            <button onClick={() => dispatch(toggleDarkMode())} className="p-2.5 rounded-xl hover:bg-cream-200 text-brown-800 transition-colors hidden sm:flex">
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {/* Wishlist */}
            {isAuthenticated && (
              <Link to="/dashboard/wishlist" className="p-2.5 rounded-xl hover:bg-cream-200 text-brown-800 transition-colors relative">
                <FiHeart size={18} />
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="p-2.5 rounded-xl hover:bg-cream-200 text-brown-800 transition-colors relative">
              <FiShoppingCart size={18} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </motion.span>
              )}
            </Link>

            {/* User */}
            {isAuthenticated ? (
              <div className="relative">
                <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-1.5 p-2 rounded-xl hover:bg-cream-200 text-brown-800 transition-colors">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                  ) : (
                    <div className="w-7 h-7 bg-gold-gradient rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{user?.name?.[0]?.toUpperCase()}</span>
                    </div>
                  )}
                  <FiChevronDown size={14} className={`transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-card-hover border border-cream-200 overflow-hidden py-1.5 z-50"
                    >
                      <div className="px-4 py-2.5 border-b border-cream-200">
                        <p className="font-semibold text-brown-900 text-sm">{user?.name}</p>
                        <p className="text-xs text-brown-700/60 truncate">{user?.email}</p>
                      </div>
                      {[
                        { label: 'Dashboard', path: '/dashboard' },
                        { label: 'My Orders', path: '/dashboard/orders' },
                        { label: 'Wishlist', path: '/dashboard/wishlist' },
                        ...(user?.role === 'admin' ? [{ label: 'Admin Panel', path: '/admin' }] : []),
                      ].map((item) => (
                        <Link key={item.path} to={item.path} className="flex items-center px-4 py-2.5 text-sm text-brown-800 hover:bg-cream-100 transition-colors">
                          {item.label}
                        </Link>
                      ))}
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-cream-200 mt-1">
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm px-4 py-2 hidden sm:flex">
                <FiUser size={15} />
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button onClick={() => dispatch(toggleMobileMenu())} className="lg:hidden p-2.5 rounded-xl hover:bg-cream-200 text-brown-800 transition-colors">
              {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-cream-200"
            >
              <form onSubmit={handleSearch} className="py-3 flex gap-2">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for makhana flavors, products..."
                  className="input-field flex-1"
                />
                <button type="submit" className="btn-primary px-5">Search</button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-cream-200 bg-white/95 backdrop-blur-md"
            >
              <div className="py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} className={`px-4 py-3 rounded-lg font-medium transition-colors ${location.pathname === link.path ? 'text-gold-600 bg-gold-50' : 'text-brown-800 hover:bg-cream-100'}`}>
                    {link.label}
                  </Link>
                ))}
                {!isAuthenticated && (
                  <div className="flex gap-2 mt-3 px-2">
                    <Link to="/login" className="btn-primary flex-1 text-center text-sm">Sign In</Link>
                    <Link to="/register" className="btn-secondary flex-1 text-center text-sm">Register</Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
