import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiCalendar, FiClock } from 'react-icons/fi';

const POSTS = [
  { id: 1, title: '6 Reasons Makhana Is the Perfect Midnight Snack', excerpt: 'Can\'t stop reaching for chips late at night? Here\'s why swapping to makhana is the best decision you\'ll make for your health.', category: 'Health', readTime: '5 min', date: 'Dec 10, 2025', image: 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?w=600&q=80', slug: 'makhana-midnight-snack' },
  { id: 2, title: 'The History of Makhana: India\'s Ancient Superfood', excerpt: 'From the wetlands of Bihar to your snack bowl — discover the fascinating 2,000-year history of lotus seeds in Indian culture.', category: 'Culture', readTime: '8 min', date: 'Nov 25, 2025', image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=600&q=80', slug: 'history-of-makhana' },
  { id: 3, title: 'Makhana vs. Popcorn: A Nutritional Showdown', excerpt: 'Both are light, crunchy, and satisfying. But which one should you reach for? We compare the two head-to-head.', category: 'Nutrition', readTime: '4 min', date: 'Nov 10, 2025', image: 'https://images.unsplash.com/photo-1551024559-d69fd9d5aaef?w=600&q=80', slug: 'makhana-vs-popcorn' },
  { id: 4, title: '5 Creative Makhana Recipes Beyond the Snack Bowl', excerpt: 'Makhana is more than just a snack. From makhana kheer to makhana curry — explore the versatility of this superfood.', category: 'Recipes', readTime: '6 min', date: 'Oct 28, 2025', image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=600&q=80', slug: 'makhana-recipes' },
  { id: 5, title: 'Why Makhana Is Perfect for Pre and Post-Workout', excerpt: 'Athletes and fitness enthusiasts are discovering what Ayurveda has known for centuries. Here\'s the science behind makhana\'s fitness benefits.', category: 'Fitness', readTime: '5 min', date: 'Oct 15, 2025', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&q=80', slug: 'makhana-workout' },
  { id: 6, title: 'How We Source the Finest Makhana from Bihar', excerpt: 'Our commitment to quality starts at the source. Take a journey with us to the makhana farms of Mithila, Bihar.', category: 'Behind the Scenes', readTime: '7 min', date: 'Oct 1, 2025', image: 'https://images.unsplash.com/photo-1571019613576-2b22c76fd955?w=600&q=80', slug: 'sourcing-makhana-bihar' },
];

const CATEGORIES = ['All', 'Health', 'Nutrition', 'Recipes', 'Fitness', 'Culture', 'Behind the Scenes'];

export default function Blog() {
  return (
    <>
      <Helmet><title>Blog — MakhanaVerse</title></Helmet>
      <div className="bg-brown-900 py-16">
        <div className="page-container text-center">
          <h1 className="font-display font-bold text-4xl text-white mb-3">MakhanaVerse Blog</h1>
          <p className="text-cream-300/70">Insights on health, nutrition, recipes, and the makhana lifestyle</p>
        </div>
      </div>

      <div className="page-container py-16">
        {/* Featured Post */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden mb-12 lg:flex">
          <div className="lg:w-1/2 h-64 lg:h-auto">
            <img src={POSTS[0].image} alt={POSTS[0].title} className="w-full h-full object-cover" />
          </div>
          <div className="lg:w-1/2 p-8 flex flex-col justify-center">
            <span className="badge-gold mb-3">{POSTS[0].category}</span>
            <h2 className="font-display font-bold text-2xl text-brown-900 mb-3">{POSTS[0].title}</h2>
            <p className="text-brown-700/70 mb-6 leading-relaxed">{POSTS[0].excerpt}</p>
            <div className="flex items-center gap-4 text-xs text-brown-700/50 mb-4">
              <div className="flex items-center gap-1"><FiCalendar size={12} />{POSTS[0].date}</div>
              <div className="flex items-center gap-1"><FiClock size={12} />{POSTS[0].readTime} read</div>
            </div>
            <Link to={`/blog/${POSTS[0].slug}`} className="btn-primary inline-flex w-fit gap-2">
              Read More <FiArrowRight size={15} />
            </Link>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.slice(1).map((post, i) => (
            <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card overflow-hidden group">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-5">
                <span className="badge-gold mb-2">{post.category}</span>
                <h3 className="font-display font-semibold text-brown-900 group-hover:text-gold-600 transition-colors mt-2 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-sm text-brown-700/60 line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-brown-700/50">
                    <div className="flex items-center gap-1"><FiCalendar size={11} />{post.date}</div>
                    <div className="flex items-center gap-1"><FiClock size={11} />{post.readTime}</div>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="text-xs text-gold-600 hover:text-gold-700 font-semibold transition-colors flex items-center gap-1">
                    Read <FiArrowRight size={11} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </>
  );
}
