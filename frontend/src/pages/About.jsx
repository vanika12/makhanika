import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const TEAM = [
  { name: 'Aryan Kapoor', role: 'Founder & CEO', avatar: 'AK', bio: 'Passionate about bringing India\'s superfoods to the world.' },
  { name: 'Priya Mehta', role: 'Head of Quality', avatar: 'PM', bio: 'Ensures every batch meets our premium standards.' },
  { name: 'Rohit Singh', role: 'Chief Flavorist', avatar: 'RS', bio: 'The creative mind behind our signature flavor profiles.' },
];

const MILESTONES = [
  { year: '2020', title: 'Founded', desc: 'MakhanaVerse was born in a small kitchen in Delhi.' },
  { year: '2021', title: '10,000 Customers', desc: 'Our first major milestone. Word spread fast.' },
  { year: '2022', title: 'Pan-India Launch', desc: 'Expanded delivery to all 28 states.' },
  { year: '2023', title: 'FSSAI Premium Certification', desc: 'Recognized for highest quality standards.' },
  { year: '2024', title: '50,000+ Happy Customers', desc: 'And growing every single day.' },
];

export default function About() {
  return (
    <>
      <Helmet><title>About Us — MakhanaVerse</title></Helmet>

      {/* Hero */}
      <section className="bg-brown-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-20" />
        <div className="page-container relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge bg-gold-500/20 text-gold-400 border border-gold-500/30 mb-4">Our Story</span>
            <h1 className="font-display font-bold text-5xl text-white mt-3 mb-4">Born from a Love of<br /><span className="text-gradient-gold">Healthy Snacking</span></h1>
            <p className="text-cream-300/70 max-w-2xl mx-auto text-lg leading-relaxed">
              We started MakhanaVerse because we believed India's most ancient superfood deserved a premium, modern stage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-cream-50">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="section-title mb-5">Why Makhana, Why Now?</h2>
              <div className="space-y-4 text-brown-700/70 leading-relaxed">
                <p>In 2020, our founder Aryan was struggling to find healthy snacks that were actually delicious. Chips were loaded with trans fats, protein bars tasted like cardboard, and everything "healthy" seemed to punish you for caring.</p>
                <p>Then he remembered his grandmother's makhana — those perfectly roasted lotus seeds she'd make on winter evenings. Simple, nutritious, satisfying. He realized this ancient Indian superfood was hiding in plain sight.</p>
                <p>So MakhanaVerse was born: to take this heritage ingredient and craft it into premium snacks that taste incredible, do your body good, and make healthy snacking something you actually look forward to.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
              <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=700&q=80" alt="Our Story" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-white">
        <div className="page-container">
          <h2 className="section-title text-center mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-cream-200 hidden lg:block" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <motion.div key={m.year} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`flex gap-8 items-center ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="card p-5 inline-block max-w-sm">
                      <span className="badge-gold text-xs mb-2">{m.year}</span>
                      <h3 className="font-display font-semibold text-brown-900 text-lg mt-1">{m.title}</h3>
                      <p className="text-brown-700/60 text-sm mt-1">{m.desc}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-gold-500 rounded-full border-4 border-white shadow-gold flex-shrink-0 hidden lg:block z-10" />
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-cream-100">
        <div className="page-container">
          <h2 className="section-title text-center mb-12">The People Behind MakhanaVerse</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {TEAM.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card p-6 text-center">
                <div className="w-16 h-16 bg-gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-gold">
                  <span className="text-white font-bold text-xl">{member.avatar}</span>
                </div>
                <h3 className="font-display font-semibold text-brown-900">{member.name}</h3>
                <p className="text-xs text-gold-600 font-medium mt-1 mb-3">{member.role}</p>
                <p className="text-sm text-brown-700/60">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold-gradient">
        <div className="page-container text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-3">Ready to Taste the Difference?</h2>
          <p className="text-white/80 mb-8">Join 50,000+ customers who've made MakhanaVerse their snack of choice.</p>
          <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-4 bg-brown-900 hover:bg-brown-800 text-white font-semibold rounded-xl transition-all">
            Shop Now <FiArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
