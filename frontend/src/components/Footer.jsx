import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const footerLinks = {
  shop: [
    { label: 'All Products', path: '/shop' },
    { label: 'Classic Flavors', path: '/shop?category=classic' },
    { label: 'Flavored Makhana', path: '/shop?category=flavored' },
    { label: 'Premium Range', path: '/shop?category=premium' },
    { label: 'Gift Packs', path: '/shop?category=gift-pack' },
  ],
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
    { label: 'FAQ', path: '/faq' },
  ],
  support: [
    { label: 'Track Order', path: '/track-order' },
    { label: 'Returns & Refunds', path: '/returns' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms & Conditions', path: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brown-900 text-cream-200">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-gold-gradient rounded-xl flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">M</span>
              </div>
              <span className="font-display font-bold text-xl text-white">Makhana<span className="text-gradient-gold">Verse</span></span>
            </Link>
            <p className="text-cream-300/70 text-sm leading-relaxed mb-6 max-w-xs">
              India's premium makhana brand, crafting healthy and delicious lotus seed snacks since 2020. 100% natural, air-roasted, and packed with nutrients.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FiInstagram, href: '#', label: 'Instagram' },
                { icon: FiFacebook, href: '#', label: 'Facebook' },
                { icon: FiTwitter, href: '#', label: 'Twitter' },
                { icon: FiYoutube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} className="w-9 h-9 bg-brown-800 hover:bg-gold-500 rounded-xl flex items-center justify-center text-cream-300 hover:text-white transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-cream-300/70 hover:text-gold-400 text-sm transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-cream-300/70 hover:text-gold-400 text-sm transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
            <h4 className="font-display font-semibold text-white mt-6 mb-4">Support</h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-cream-300/70 hover:text-gold-400 text-sm transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-cream-300/70">
                <FiMapPin className="text-gold-400 mt-0.5 flex-shrink-0" size={15} />
                <span>MakhanaVerse HQ, Connaught Place, New Delhi — 110001</span>
              </li>
              <li>
                <a href="tel:+911234567890" className="flex items-center gap-3 text-sm text-cream-300/70 hover:text-gold-400 transition-colors">
                  <FiPhone className="text-gold-400 flex-shrink-0" size={15} />
                  +91 12345 67890
                </a>
              </li>
              <li>
                <a href="mailto:hello@makhanaverse.in" className="flex items-center gap-3 text-sm text-cream-300/70 hover:text-gold-400 transition-colors">
                  <FiMail className="text-gold-400 flex-shrink-0" size={15} />
                  hello@makhanaverse.in
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-white font-medium text-sm mb-2">Subscribe for offers</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email" className="flex-1 px-3 py-2 bg-brown-800 border border-brown-700 rounded-lg text-sm text-cream-100 placeholder-cream-300/40 focus:outline-none focus:border-gold-500 transition-colors" />
                <button type="submit" className="px-3 py-2 bg-gold-500 hover:bg-gold-600 text-white rounded-lg text-sm font-medium transition-colors">
                  Go
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-brown-800">
        <div className="page-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-300/50 text-xs">© {new Date().getFullYear()} MakhanaVerse. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/200px-UPI-Logo-vector.svg.png" alt="UPI" className="h-5 opacity-60 hover:opacity-100 transition-opacity" />
            <span className="text-cream-300/30 text-xs">Secure Payments via Razorpay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
