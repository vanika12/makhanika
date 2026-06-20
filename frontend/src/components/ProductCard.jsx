import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiStar, FiEye } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { toggleWishlistItem } from '../redux/slices/wishlistSlice';
import { userAPI } from '../services/api';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

export default function ProductCard({ product, viewMode = 'grid' }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const [isWishlisting, setIsWishlisting] = useState(false);

  const isWishlisted = wishlistItems.includes(product._id);
  const imageUrl = product.images?.[0]?.url || '/images/makhana-product.svg';
  const displayPrice = product.discountPrice || product.price;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.stock === 0) return;
    dispatch(addToCart({ product, quantity: 1 }));
    toast.success(`${product.name} added to cart!`, { icon: '🛒' });
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please sign in to use wishlist');
      return;
    }
    setIsWishlisting(true);
    try {
      await userAPI.toggleWishlist(product._id);
      dispatch(toggleWishlistItem(product._id));
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', { icon: isWishlisted ? '💔' : '❤️' });
    } catch {
      toast.error('Failed to update wishlist');
    } finally {
      setIsWishlisting(false);
    }
  };

  if (viewMode === 'list') {
    return (
      <motion.div whileHover={{ y: -2 }} className="card flex gap-5 p-4 group">
        <Link to={`/product/${product.slug}`} className="flex-shrink-0">
          <img src={imageUrl} alt={product.name} className="w-28 h-28 object-cover rounded-xl" loading="lazy" onError={(e) => { e.target.src = '/images/makhana-product.svg'; }} />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-display font-semibold text-brown-900 hover:text-gold-600 transition-colors line-clamp-1">{product.name}</h3>
          </Link>
          <p className="text-sm text-brown-700/60 mt-1 line-clamp-2">{product.shortDescription}</p>
          <div className="flex items-center gap-1 mt-2">
            <FiStar size={13} className="text-gold-500 fill-gold-500" />
            <span className="text-xs font-semibold text-brown-800">{product.rating?.toFixed(1)}</span>
            <span className="text-xs text-brown-700/50">({product.numReviews})</span>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-brown-900">{formatPrice(displayPrice)}</span>
              {product.discountPrice && <span className="text-sm text-brown-700/50 line-through">{formatPrice(product.price)}</span>}
            </div>
            <button onClick={handleAddToCart} disabled={product.stock === 0} className="btn-primary text-sm px-4 py-2">
              <FiShoppingCart size={14} /> Add
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="card group overflow-hidden flex flex-col"
    >
      <Link to={`/product/${product.slug}`} className="relative overflow-hidden block">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-cream-100">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            onError={(e) => { e.target.src = '/images/makhana-product.svg'; }}
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.bestseller && <span className="badge bg-gold-500 text-white text-[10px]">Best Seller</span>}
            {product.newArrival && <span className="badge bg-forest-500 text-white text-[10px]">New</span>}
            {product.discountPercent > 0 && <span className="badge bg-red-500 text-white text-[10px]">{product.discountPercent}% OFF</span>}
            {product.stock === 0 && <span className="badge bg-gray-500 text-white text-[10px]">Out of Stock</span>}
          </div>
          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            disabled={isWishlisting}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-brown-700 hover:bg-red-500 hover:text-white'}`}
          >
            <FiHeart size={14} className={isWishlisted ? 'fill-white' : ''} />
          </button>
          {/* Quick View Overlay */}
          <div className="absolute inset-0 bg-brown-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Link to={`/product/${product.slug}`} className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-brown-900 hover:bg-gold-500 hover:text-white transition-colors shadow-sm">
              <FiEye size={15} />
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-brown-900 hover:bg-gold-500 hover:text-white transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiShoppingCart size={15} />
            </button>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-display font-semibold text-brown-900 hover:text-gold-600 transition-colors line-clamp-1 text-base">{product.name}</h3>
        </Link>
        <p className="text-xs text-brown-700/60 mt-1 line-clamp-2 flex-1">{product.shortDescription || product.description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} size={11} className={`${i < Math.round(product.rating || 0) ? 'text-gold-500 fill-gold-500' : 'text-cream-300'}`} />
          ))}
          <span className="text-xs text-brown-700/60 ml-1">({product.numReviews || 0})</span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-base font-bold text-brown-900">{formatPrice(displayPrice)}</span>
            {product.discountPrice && (
              <span className="text-xs text-brown-700/50 line-through ml-1.5">{formatPrice(product.price)}</span>
            )}
            {product.weight && <p className="text-[10px] text-brown-700/50 mt-0.5">{product.weight}</p>}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="btn-primary text-xs px-3 py-2 gap-1"
          >
            <FiShoppingCart size={12} />
            {product.stock === 0 ? 'Sold Out' : 'Add'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
