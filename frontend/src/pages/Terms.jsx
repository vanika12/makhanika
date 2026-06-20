import { Helmet } from 'react-helmet-async';

export default function Terms() {
  return (
    <>
      <Helmet><title>Terms & Conditions — MakhanaVerse</title></Helmet>
      <div className="page-container py-16 max-w-3xl">
        <h1 className="font-display font-bold text-4xl text-brown-900 mb-2">Terms & Conditions</h1>
        <p className="text-brown-700/50 mb-10">Last updated: December 2025</p>
        <div className="space-y-8 text-brown-700/80 leading-relaxed">
          {[
            { title: '1. Acceptance of Terms', content: 'By accessing and using the MakhanaVerse website, you accept and agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, please do not use our service.' },
            { title: '2. Products and Pricing', content: 'All prices are listed in Indian Rupees (INR) and include applicable taxes. We reserve the right to modify prices at any time. Product images are for illustrative purposes and may vary slightly from actual products.' },
            { title: '3. Orders and Payment', content: 'Orders are subject to availability. We reserve the right to cancel orders at our discretion. Payment must be made at the time of ordering. We accept payments via Razorpay (UPI, cards, net banking) and Cash on Delivery.' },
            { title: '4. Shipping Policy', content: 'We deliver Pan-India. Standard delivery takes 3-7 business days. Free shipping on orders above ₹499. Delivery timelines may vary during festivals or peak seasons.' },
            { title: '5. Returns and Refunds', content: 'We offer a 7-day return policy for damaged or incorrect products. To initiate a return, contact hello@makhanaverse.in within 7 days of receiving your order. Refunds are processed within 7-10 business days.' },
            { title: '6. Intellectual Property', content: 'All content on this website, including text, graphics, logos, and images, is the property of MakhanaVerse and protected by intellectual property laws. Unauthorized use is prohibited.' },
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
