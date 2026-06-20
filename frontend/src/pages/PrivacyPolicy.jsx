import { Helmet } from 'react-helmet-async';

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet><title>Privacy Policy — MakhanaVerse</title></Helmet>
      <div className="page-container py-16 max-w-3xl">
        <h1 className="font-display font-bold text-4xl text-brown-900 mb-2">Privacy Policy</h1>
        <p className="text-brown-700/50 mb-10">Last updated: December 2025</p>
        <div className="prose prose-brown max-w-none space-y-8 text-brown-700/80 leading-relaxed">
          {[
            { title: '1. Information We Collect', content: 'We collect information you provide directly, such as name, email, phone number, and shipping address when you create an account or place an order. We also collect payment information processed securely through Razorpay (we never store card details). Usage data including pages visited, products viewed, and interaction data may be collected automatically.' },
            { title: '2. How We Use Your Information', content: 'Your information is used to process and fulfill your orders, communicate about your account and orders, send promotional emails (you can unsubscribe anytime), improve our products and services, and comply with legal obligations. We do not sell your personal information to third parties.' },
            { title: '3. Data Security', content: 'We implement industry-standard security measures including SSL/TLS encryption, secure payment processing through Razorpay, and regular security audits to protect your personal information from unauthorized access, alteration, or disclosure.' },
            { title: '4. Cookies', content: 'We use cookies to maintain your session, remember your cart items, analyze site traffic, and personalize your experience. You can control cookie settings through your browser, though disabling cookies may affect site functionality.' },
            { title: '5. Your Rights', content: 'You have the right to access, correct, or delete your personal data. You may request a copy of your data or ask us to delete your account by contacting hello@makhanaverse.in. We will respond to requests within 30 days.' },
            { title: '6. Contact Us', content: 'For privacy-related inquiries, contact our Data Protection Officer at privacy@makhanaverse.in or write to us at MakhanaVerse HQ, Connaught Place, New Delhi — 110001.' },
          ].map(({ title, content }) => (
            <section key={title}>
              <h2 className="font-display font-semibold text-xl text-brown-900 mb-3">{title}</h2>
              <p>{content}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
