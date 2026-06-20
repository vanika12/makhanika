import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { FiArrowRight, FiStar, FiShield, FiTruck, FiRefreshCw, FiCheck } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ui/LoadingSpinner';

const FLOATING_ICONS = [
  { top: '15%', left: '8%', size: 60, delay: 0 },
  { top: '60%', left: '5%', size: 40, delay: 1.5 },
  { top: '25%', right: '6%', size: 50, delay: 0.8 },
  { top: '70%', right: '8%', size: 70, delay: 2 },
  { top: '45%', left: '12%', size: 35, delay: 3 },
  { top: '10%', right: '18%', size: 45, delay: 1 },
];

const HEALTH_BENEFITS = [
  { icon: '🧠', title: 'Brain Health', desc: 'Rich in thiamine (B1) that supports cognitive function' },
  { icon: '💪', title: 'High Protein', desc: '9-11g protein per 30g serving — ideal post-workout snack' },
  { icon: '🌱', title: '100% Natural', desc: 'No preservatives, no artificial colors, no MSG' },
  { icon: '🔥', title: 'Low Calorie', desc: 'Only 265-340 kcal per 100g — guilt-free snacking' },
  { icon: '🦷', title: 'Bone Strength', desc: 'High calcium & phosphorus content for strong bones' },
  { icon: '⚡', title: 'Energy Boost', desc: 'Complex carbs provide sustained energy throughout the day' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', city: 'Mumbai', rating: 5, text: 'The Himalayan Salt Makhana is absolutely divine! I\'ve replaced my evening chips with MakhanaVerse and never looked back.', avatar: 'PS' },
  { name: 'Rahul Gupta', city: 'Delhi', rating: 5, text: 'Ordered the Festive Gift Box for Diwali — my entire family loved it! The packaging is premium and the flavors are incredible.', avatar: 'RG' },
  { name: 'Ananya Singh', city: 'Bangalore', rating: 5, text: 'Finally a healthy snack that actually tastes amazing. The Peri Peri flavor is addictive — in the best way possible!', avatar: 'AS' },
  { name: 'Vikram Patel', city: 'Ahmedabad', rating: 4, text: 'Super fast delivery and the quality is consistent. My go-to snack for movie nights. Caramel Makhana is a masterpiece.', avatar: 'VP' },
];

const WHY_US = [
  { icon: FiShield, title: 'Premium Quality', desc: 'Handpicked lotus seeds from Bihar, India\'s makhana capital' },
  { icon: '🌿', title: 'Organic & Natural', desc: 'No pesticides, no chemicals — straight from farm to pack' },
  { icon: FiTruck, title: 'Fast Delivery', desc: 'Free shipping on orders above ₹499. Pan-India delivery.' },
  { icon: FiRefreshCw, title: 'Easy Returns', desc: '7-day hassle-free returns if you\'re not satisfied' },
];

const INSTAGRAM_POSTS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  url: '/images/makhana-product.svg',
}));

function FloatingParticle({ style, delay }) {
  return (
    <motion.div
      className="absolute opacity-20 select-none pointer-events-none"
      style={style}
      animate={{ y: [-15, 15, -15], rotate: [-5, 5, -5] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <div className="rounded-full bg-gold-500/30 backdrop-blur-sm flex items-center justify-center" style={{ width: style.size, height: style.size }}>
        <span className="text-2xl">🌸</span>
      </div>
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const { data: featuredData, isLoading: featuredLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => productAPI.getFeatured().then((r) => r.data),
  });

  const { data: bestsellerData, isLoading: bestsellerLoading } = useQuery({
    queryKey: ['bestseller-products'],
    queryFn: () => productAPI.getBestSellers().then((r) => r.data),
  });

  return (
    <>
      <Helmet>
        <title>MakhanaVerse — Premium Makhana | Crunch Healthy. Live Better.</title>
        <meta name="description" content="India's premium makhana brand. Handcrafted lotus seed snacks in 6 exciting flavors. Healthy, natural, delicious. Shop now!" />
      </Helmet>

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[100svh] bg-hero-gradient overflow-hidden flex items-center">
        {/* Background texture */}
        <div className="absolute inset-0 bg-grain opacity-30" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-brown-900/90 via-brown-900/70 to-brown-800/80" />

        {/* Floating particles */}
        {FLOATING_ICONS.map((p, i) => (
          <FloatingParticle key={i} style={p} delay={p.delay} />
        ))}

        {/* Hero image */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
            <img
              src="/images/makhana-product.svg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <div className="relative page-container py-24 lg:py-32 z-10">
          <div className="max-w-3xl">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse" />
              India's #1 Premium Makhana Brand
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
            >
              Crunch Healthy.{' '}
              <span className="text-gradient-gold block">Live Better.</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-cream-200/80 text-lg lg:text-xl leading-relaxed mb-8 max-w-xl"
            >
              Premium handcrafted lotus seeds, air-roasted to perfection in 6 irresistible flavors.
              The ancient Indian superfood, reimagined for the modern palate.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link to="/shop" className="btn-primary text-base px-8 py-4 gap-2 group shadow-gold">
                Shop Now
                <FiArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-cream-200/30 text-cream-200 hover:bg-cream-200/10 font-semibold rounded-xl transition-all duration-300">
                Our Story
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex flex-wrap gap-8"
            >
              {[['50,000+', 'Happy Customers'], ['6', 'Unique Flavors'], ['100%', 'Natural & Pure'], ['4.8★', 'Avg Rating']].map(([val, label]) => (
                <div key={label}>
                  <p className="text-2xl font-display font-bold text-gold-400">{val}</p>
                  <p className="text-cream-300/60 text-xs tracking-wide">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-300/40"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-cream-300/40 to-transparent" />
        </motion.div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-white border-y border-cream-200 py-5">
        <div className="page-container">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[
              { icon: '🌾', text: 'Premium Bihar Makhana' },
              { icon: '🔥', text: 'Air-Roasted, Not Fried' },
              { icon: '✅', text: 'FSSAI Certified' },
              { icon: '📦', text: 'Free Shipping ₹499+' },
              { icon: '💯', text: '7-Day Returns' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-brown-700/80">
                <span className="text-xl">{icon}</span>
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 bg-cream-50">
        <div className="page-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="badge-gold mb-3">Featured Collection</span>
            <h2 className="section-title mt-2">Our Star Flavors</h2>
            <p className="section-subtitle max-w-lg mx-auto">
              Handpicked favorites that customers can't stop reordering.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredLoading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <motion.div key={i} variants={fadeUp}><ProductCardSkeleton /></motion.div>
                ))
              : featuredData?.products?.slice(0, 4).map((p) => (
                  <motion.div key={p._id} variants={fadeUp}>
                    <ProductCard product={p} />
                  </motion.div>
                ))}
          </motion.div>
          <div className="text-center mt-10">
            <Link to="/shop" className="btn-secondary">
              View All Products <FiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* BESTSELLERS BANNER */}
      <section className="py-20 bg-cream-200/50">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <span className="badge bg-gold-100 text-gold-700 mb-4">Best Sellers</span>
              <h2 className="section-title mt-2 mb-4">Customer Favorites</h2>
              <p className="text-brown-700/70 leading-relaxed mb-8">
                These are the flavors our community loves the most. Each one crafted with precision,
                seasoned with expertise, and roasted to the perfect crunch.
              </p>
              <div className="space-y-3">
                {bestsellerData?.products?.slice(0, 4).map((p) => (
                  <Link key={p._id} to={`/product/${p.slug}`} className="flex items-center gap-4 p-3 bg-white rounded-xl hover:shadow-card transition-all group">
                    <img src={p.images?.[0]?.url || ''} alt={p.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-brown-900 group-hover:text-gold-600 transition-colors text-sm">{p.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <FiStar size={11} className="text-gold-500 fill-gold-500" />
                        <span className="text-xs text-brown-700/60">{p.rating?.toFixed(1)} ({p.numReviews})</span>
                      </div>
                    </div>
                    <span className="font-bold text-brown-900 text-sm flex-shrink-0">₹{p.discountPrice || p.price}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-3xl overflow-hidden aspect-square bg-cream-200">
                <img src="/images/makhana-product.svg" alt="Premium Makhana" className="w-full h-full object-contain p-6" />
              </div>
              {/* Float card */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card-hover p-4"
              >
                <p className="text-xs text-brown-700/60 font-medium">Monthly Orders</p>
                <p className="text-2xl font-display font-bold text-brown-900">12,500+</p>
                <div className="flex mt-1">
                  {[...Array(5)].map((_, i) => <FiStar key={i} size={12} className="text-gold-500 fill-gold-500" />)}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HEALTH BENEFITS */}
      <section className="py-20 bg-brown-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-20" />
        <div className="page-container relative">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="badge bg-gold-500/20 text-gold-400 border border-gold-500/30 mb-3">Why Makhana?</span>
            <h2 className="font-display font-bold text-4xl text-white mt-2">The Superfood Benefits</h2>
            <p className="text-cream-300/60 mt-3 max-w-lg mx-auto">
              Lotus seeds have been a part of Ayurvedic medicine for thousands of years. Discover why.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {HEALTH_BENEFITS.map((benefit) => (
              <motion.div key={benefit.title} variants={fadeUp} className="bg-brown-800/60 backdrop-blur-sm border border-brown-700/50 rounded-2xl p-6 hover:border-gold-500/30 transition-colors group">
                <span className="text-3xl mb-4 block">{benefit.icon}</span>
                <h3 className="font-display font-semibold text-white text-lg mb-2">{benefit.title}</h3>
                <p className="text-cream-300/60 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-cream-50">
        <div className="page-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="badge-gold mb-3">Customer Love</span>
            <h2 className="section-title mt-2">What Our Community Says</h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div key={t.name} variants={fadeUp} className="card p-5 hover:shadow-card-hover transition-all">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => <FiStar key={i} size={13} className="text-gold-500 fill-gold-500" />)}
                </div>
                <p className="text-brown-800 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 border-t border-cream-200 pt-3">
                  <div className="w-9 h-9 bg-gold-gradient rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">{t.avatar}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-brown-900 text-sm">{t.name}</p>
                    <p className="text-brown-700/50 text-xs">{t.city}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 bg-white">
        <div className="page-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <h2 className="section-title">Why Choose MakhanaVerse?</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_US.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center group">
                <div className="w-16 h-16 bg-gold-50 group-hover:bg-gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 shadow-sm group-hover:shadow-gold">
                  {typeof item.icon === 'string' ? (
                    <span className="text-2xl">{item.icon}</span>
                  ) : (
                    <item.icon size={24} className="text-gold-600 group-hover:text-white transition-colors" />
                  )}
                </div>
                <h3 className="font-display font-semibold text-brown-900 mb-2">{item.title}</h3>
                <p className="text-brown-700/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="py-20 bg-cream-100">
        <div className="page-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <h2 className="section-title">#MakhanaVerse Community</h2>
            <p className="section-subtitle">Tag us @makhanaverse and get featured!</p>
          </motion.div>
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
            {INSTAGRAM_POSTS.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="aspect-square rounded-2xl overflow-hidden cursor-pointer group"
              >
                <img src={post.url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 bg-gold-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-30" />
        <div className="page-container relative text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">Get 10% Off Your First Order</h2>
            <p className="text-white/80 mb-8">Subscribe to our newsletter for exclusive deals, new flavor launches & health tips.</p>
            <form className="flex flex-col sm:flex-row max-w-md mx-auto gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-xl bg-white/20 backdrop-blur border border-white/40 text-white placeholder-white/60 focus:outline-none focus:bg-white/30 transition-all"
              />
              <button type="submit" className="px-6 py-3.5 bg-brown-900 hover:bg-brown-800 text-white font-semibold rounded-xl transition-all duration-200 shadow-md">
                Subscribe
              </button>
            </form>
            <p className="text-white/60 text-xs mt-4">Use code <strong>WELCOME10</strong> at checkout. No spam, ever.</p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
