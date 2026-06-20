import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiChevronDown, FiSearch } from 'react-icons/fi';

const FAQS = [
  { q: 'What is makhana?', a: 'Makhana (fox nuts / lotus seeds) are puffed seeds from the Euryale ferox aquatic plant. They have been consumed in India for thousands of years as a nutritious superfood, and are especially popular during fasting periods. They are rich in protein, fiber, calcium, and antioxidants.' },
  { q: 'Are MakhanaVerse products healthy?', a: 'Yes! Our makhana is air-roasted (not fried), contains no artificial preservatives, no MSG, and no trans fats. It\'s naturally gluten-free, low in calories, high in protein, and contains essential minerals.' },
  { q: 'How long does the makhana stay fresh?', a: 'Our products have a shelf life of 6 months from the manufacturing date when stored in a cool, dry place. Once opened, consume within 30 days for the best crunch.' },
  { q: 'Do you offer free shipping?', a: 'Yes! We offer free shipping on all orders above ₹499. For orders below ₹499, a flat shipping charge of ₹49 applies. We deliver Pan-India.' },
  { q: 'How can I track my order?', a: 'Once your order is shipped, you\'ll receive a tracking ID via email. You can also track your order in your account dashboard under "My Orders".' },
  { q: 'What is your return policy?', a: 'We offer a 7-day hassle-free return policy. If you\'re not satisfied with your purchase for any reason, contact us within 7 days of delivery and we\'ll arrange a refund or replacement.' },
  { q: 'Do you ship internationally?', a: 'Currently, we only ship within India. International shipping is coming soon — stay tuned!' },
  { q: 'Are your products suitable for diabetics?', a: 'Makhana has a low glycemic index and can be part of a diabetic-friendly diet. However, please consult your doctor before making dietary changes.' },
  { q: 'Can I use multiple coupon codes on one order?', a: 'Only one coupon code can be applied per order. We recommend using the code that gives you the best discount.' },
  { q: 'Do you offer bulk or corporate orders?', a: 'Yes! We offer special pricing for bulk orders and corporate gifting. Please reach out to us at hello@makhanaverse.in with your requirements.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = FAQS.filter((f) =>
    f.q.toLowerCase().includes(search.toLowerCase()) ||
    f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Helmet><title>FAQ — MakhanaVerse</title></Helmet>
      <div className="bg-brown-900 py-16">
        <div className="page-container text-center">
          <h1 className="font-display font-bold text-4xl text-white mb-3">Frequently Asked Questions</h1>
          <p className="text-cream-300/70 mb-8">Everything you need to know about MakhanaVerse</p>
          <div className="relative max-w-md mx-auto">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-cream-300/40" size={16} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search FAQ..." className="w-full pl-11 pr-4 py-3.5 bg-brown-800 border border-brown-700 rounded-xl text-cream-100 placeholder-cream-300/40 focus:outline-none focus:border-gold-500" />
          </div>
        </div>
      </div>

      <div className="page-container py-16 max-w-3xl">
        {filtered.length === 0 ? (
          <p className="text-center text-brown-700/50 py-12">No results found for "{search}"</p>
        ) : (
          <div className="space-y-3">
            {filtered.map((faq, i) => (
              <div key={i} className="card overflow-hidden">
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-medium text-brown-900 pr-4">{faq.q}</span>
                  <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
                    <FiChevronDown size={18} className="text-gold-500" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="px-5 pb-5 text-brown-700/70 text-sm leading-relaxed border-t border-cream-100 pt-4">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
