import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

const STEPS = [
  { step: '1', title: 'Contact Us', desc: 'Email hello@makhanaverse.in within 7 days of receiving your order with your order number and reason for return.' },
  { step: '2', title: 'Get Approval', desc: 'Our team will review your request and send you a return authorization within 24 hours.' },
  { step: '3', title: 'Ship It Back', desc: 'Pack the item securely and ship it to our warehouse. We\'ll cover return shipping for damaged/incorrect items.' },
  { step: '4', title: 'Refund Processed', desc: 'Once we receive and inspect the item, your refund will be processed within 7-10 business days.' },
];

export default function Returns() {
  return (
    <>
      <Helmet><title>Returns & Refunds — MakhanaVerse</title></Helmet>
      <div className="bg-brown-900 py-16">
        <div className="page-container text-center">
          <h1 className="font-display font-bold text-4xl text-white mb-3">Returns & Refunds</h1>
          <p className="text-cream-300/70 max-w-xl mx-auto">We want you to love every MakhanaVerse order. If something isn't right, we'll make it right.</p>
        </div>
      </div>

      <div className="page-container py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="section-title mb-6">Our Return Process</h2>
            <div className="space-y-6">
              {STEPS.map((s) => (
                <div key={s.step} className="flex gap-4">
                  <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center flex-shrink-0 shadow-gold">
                    <span className="text-white font-bold text-sm">{s.step}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brown-900 mb-1">{s.title}</h3>
                    <p className="text-brown-700/70 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="card p-6 mb-6">
              <h3 className="font-display font-semibold text-lg text-brown-900 mb-4">What Can Be Returned?</h3>
              <div className="space-y-2">
                {['Damaged or defective products', 'Incorrect items delivered', 'Products significantly different from description', 'Missing items from your order'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-brown-700/80">
                    <FiCheck size={14} className="text-forest-500 flex-shrink-0" />{item}
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-6 bg-gold-50 border-2 border-gold-200">
              <h3 className="font-display font-semibold text-lg text-brown-900 mb-3">Our Promise</h3>
              <p className="text-brown-700/70 text-sm leading-relaxed mb-4">If you're not 100% satisfied with your order for any reason, contact us and we'll do everything we can to make it right — whether that's a replacement, refund, or credit.</p>
              <Link to="/contact" className="btn-primary text-sm">Contact Support</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
