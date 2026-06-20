import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { FiShoppingCart, FiHeart, FiStar, FiMinus, FiPlus, FiShare2, FiCheck, FiChevronDown } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { productAPI, userAPI } from '../services/api';
import { addToCart } from '../redux/slices/cartSlice';
import { toggleWishlistItem } from '../redux/slices/wishlistSlice';
import { formatPrice, formatDate } from '../utils/helpers';
import ProductCard from '../components/ProductCard';
import { PageLoader } from '../components/ui/LoadingSpinner';
import StarRating from '../components/ui/StarRating';

const TABS = ['Description', 'Nutrition', 'Reviews'];

export default function ProductDetail() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('Description');
  const [zoomStyle, setZoomStyle] = useState({});
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => productAPI.getBySlug(slug).then((r) => r.data),
  });

  const { data: similarData } = useQuery({
    queryKey: ['similar', data?.product?._id],
    queryFn: () => productAPI.getSimilar(data.product._id).then((r) => r.data),
    enabled: !!data?.product?._id,
  });

  if (isLoading) return <PageLoader />;
  if (!data?.product) return (
    <div className="page-container py-24 text-center">
      <h2 className="section-title mb-4">Product Not Found</h2>
      <Link to="/shop" className="btn-primary">Back to Shop</Link>
    </div>
  );

  const product = data.product;
  const displayPrice = product.discountPrice || product.price;
  const isWishlisted = wishlistItems.includes(product._id);
  const images = product.images?.length > 0 ? product.images : [{ url: '/images/makhana-product.svg' }];

  const handleImageZoom = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomStyle({ backgroundPosition: `${x}% ${y}%`, backgroundImage: `url(${images[activeImage].url})` });
  };

  const handleAddToCart = () => {
    if (product.stock === 0) return;
    dispatch(addToCart({ product, quantity }));
    toast.success(`${product.name} × ${quantity} added to cart!`, { icon: '🛒' });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    window.location.href = '/checkout';
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) { toast.info('Please sign in to use wishlist'); return; }
    try {
      await userAPI.toggleWishlist(product._id);
      dispatch(toggleWishlistItem(product._id));
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
    } catch { toast.error('Failed to update wishlist'); }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.info('Please sign in to leave a review'); return; }
    setSubmittingReview(true);
    try {
      await productAPI.addReview(product._id, reviewData);
      toast.success('Review submitted!');
      setReviewData({ rating: 5, comment: '' });
      refetch();
    } catch (err) {
      toast.error(err?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!');
    }
  };

  return (
    <>
      <Helmet>
        <title>{product.name} — MakhanaVerse</title>
        <meta name="description" content={product.shortDescription || product.description} />
      </Helmet>

      <div className="page-container py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-brown-700/60 mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-gold-600">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-gold-600">Shop</Link>
          <span>/</span>
          <span className="text-brown-900">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div
              className="aspect-square rounded-3xl overflow-hidden bg-cream-100 cursor-zoom-in relative"
              onMouseMove={handleImageZoom}
              onMouseLeave={() => setZoomStyle({})}
              style={zoomStyle.backgroundImage ? { ...zoomStyle, backgroundSize: '200%', backgroundRepeat: 'no-repeat' } : {}}
            >
              {!zoomStyle.backgroundImage && (
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={images[activeImage]?.url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              )}
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.bestseller && <span className="badge bg-gold-500 text-white">Best Seller</span>}
                {product.discountPercent > 0 && <span className="badge bg-red-500 text-white">{product.discountPercent}% OFF</span>}
              </div>
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImage(i)} className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImage === i ? 'border-gold-500 shadow-gold' : 'border-transparent hover:border-cream-300'}`}>
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-3">
              <div>
                {product.category && <span className="badge-gold capitalize mb-2">{product.category}</span>}
                <h1 className="font-display font-bold text-3xl text-brown-900 mt-2">{product.name}</h1>
              </div>
              <div className="flex gap-2">
                <button onClick={handleShare} className="w-9 h-9 bg-cream-100 hover:bg-cream-200 rounded-xl flex items-center justify-center text-brown-700 transition-colors">
                  <FiShare2 size={15} />
                </button>
                <button onClick={handleWishlist} className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${isWishlisted ? 'bg-red-500 text-white' : 'bg-cream-100 hover:bg-red-50 text-brown-700 hover:text-red-500'}`}>
                  <FiHeart size={15} className={isWishlisted ? 'fill-white' : ''} />
                </button>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <StarRating rating={product.rating || 0} size={16} />
              <span className="text-sm font-semibold text-brown-800">{product.rating?.toFixed(1)}</span>
              <span className="text-sm text-brown-700/50">({product.numReviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-display font-bold text-brown-900">{formatPrice(displayPrice)}</span>
              {product.discountPrice && (
                <>
                  <span className="text-xl text-brown-700/40 line-through">{formatPrice(product.price)}</span>
                  <span className="badge bg-red-50 text-red-600 text-sm">Save {formatPrice(product.price - product.discountPrice)}</span>
                </>
              )}
            </div>
            {product.weight && <p className="text-sm text-brown-700/60 -mt-4 mb-5">Weight: {product.weight}</p>}

            {/* Description */}
            <p className="text-brown-700/70 leading-relaxed mb-6">{product.shortDescription || product.description?.substring(0, 150)}</p>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-5">
              {product.stock > 0 ? (
                <><FiCheck className="text-forest-500" size={15} /> <span className="text-sm font-medium text-forest-500">In Stock</span> <span className="text-sm text-brown-700/50">({product.stock} available)</span></>
              ) : (
                <span className="text-sm font-medium text-red-500">Out of Stock</span>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-brown-800">Qty:</span>
              <div className="flex items-center border border-cream-300 rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2.5 hover:bg-cream-100 transition-colors text-brown-800">
                  <FiMinus size={14} />
                </button>
                <span className="px-4 py-2.5 font-semibold text-brown-900 min-w-[40px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-3 py-2.5 hover:bg-cream-100 transition-colors text-brown-800">
                  <FiPlus size={14} />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 mb-8">
              <button onClick={handleAddToCart} disabled={product.stock === 0} className="btn-secondary flex-1 gap-2">
                <FiShoppingCart size={16} />
                Add to Cart
              </button>
              <button onClick={handleBuyNow} disabled={product.stock === 0} className="btn-primary flex-1">
                Buy Now
              </button>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3">
              {[['🌾', '100% Natural'], ['🔥', 'Air Roasted'], ['✅', 'FSSAI Certified'], ['🚚', 'Free Shipping ₹499+']].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-2 text-sm text-brown-700/70">
                  <span>{icon}</span>{text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex border-b border-cream-200 mb-8 gap-2">
            {TABS.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-3 font-medium text-sm border-b-2 -mb-px transition-all ${activeTab === tab ? 'border-gold-500 text-gold-600' : 'border-transparent text-brown-700/60 hover:text-brown-900'}`}>
                {tab} {tab === 'Reviews' && `(${product.numReviews})`}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              {activeTab === 'Description' && (
                <div className="prose max-w-none">
                  <p className="text-brown-700/80 leading-relaxed text-base">{product.description}</p>
                  {product.ingredients?.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-display font-semibold text-brown-900 mb-3">Ingredients</h4>
                      <p className="text-brown-700/70">{product.ingredients.join(', ')}</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'Nutrition' && product.nutritionFacts && (
                <div className="max-w-md">
                  <div className="bg-white rounded-2xl border-2 border-brown-900 overflow-hidden">
                    <div className="bg-brown-900 text-white p-4">
                      <h3 className="font-display font-bold text-xl">Nutrition Facts</h3>
                      <p className="text-cream-300/70 text-sm">Serving size: {product.nutritionFacts.servingSize}</p>
                    </div>
                    <div className="divide-y divide-cream-200">
                      {[
                        ['Calories', product.nutritionFacts.calories],
                        ['Protein', product.nutritionFacts.protein],
                        ['Carbohydrates', product.nutritionFacts.carbohydrates],
                        ['Total Fat', product.nutritionFacts.fat],
                        ['Dietary Fiber', product.nutritionFacts.fiber],
                        ['Sodium', product.nutritionFacts.sodium],
                      ].map(([label, value]) => value && (
                        <div key={label} className="flex justify-between px-4 py-2.5 text-sm">
                          <span className="text-brown-700/70">{label}</span>
                          <span className="font-semibold text-brown-900">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Reviews' && (
                <div className="space-y-8">
                  {/* Review Summary */}
                  <div className="flex items-center gap-6 p-5 bg-cream-100 rounded-2xl">
                    <div className="text-center">
                      <p className="text-5xl font-display font-bold text-brown-900">{product.rating?.toFixed(1)}</p>
                      <StarRating rating={product.rating || 0} size={18} />
                      <p className="text-sm text-brown-700/60 mt-1">{product.numReviews} reviews</p>
                    </div>
                  </div>

                  {/* Review Form */}
                  {isAuthenticated && (
                    <form onSubmit={handleReviewSubmit} className="card p-5">
                      <h4 className="font-display font-semibold text-brown-900 mb-4">Write a Review</h4>
                      <div className="mb-4">
                        <label className="label">Rating</label>
                        <StarRating rating={reviewData.rating} size={24} interactive onChange={(r) => setReviewData({ ...reviewData, rating: r })} />
                      </div>
                      <div className="mb-4">
                        <label className="label">Comment</label>
                        <textarea
                          value={reviewData.comment}
                          onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                          rows={3}
                          className="input-field resize-none"
                          placeholder="Share your experience..."
                          required
                        />
                      </div>
                      <button type="submit" disabled={submittingReview} className="btn-primary">
                        {submittingReview ? 'Submitting...' : 'Submit Review'}
                      </button>
                    </form>
                  )}

                  {/* Reviews List */}
                  <div className="space-y-4">
                    {product.reviews?.map((review) => (
                      <div key={review._id} className="card p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gold-gradient rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">{review.name[0]}</span>
                            </div>
                            <div>
                              <p className="font-semibold text-brown-900 text-sm">{review.name}</p>
                              <StarRating rating={review.rating} size={13} />
                            </div>
                          </div>
                          <span className="text-xs text-brown-700/50">{formatDate(review.createdAt)}</span>
                        </div>
                        <p className="text-brown-700/80 text-sm leading-relaxed">{review.comment}</p>
                      </div>
                    ))}
                    {product.reviews?.length === 0 && (
                      <p className="text-center text-brown-700/50 py-8">No reviews yet. Be the first to review!</p>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Similar Products */}
        {similarData?.products?.length > 0 && (
          <div>
            <h2 className="section-title mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarData.products.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
