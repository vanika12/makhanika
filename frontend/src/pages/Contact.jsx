import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck } from 'react-icons/fi';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <Helmet><title>Contact Us — MakhanaVerse</title></Helmet>
      <div className="bg-brown-900 py-16">
        <div className="page-container text-center">
          <h1 className="font-display font-bold text-4xl text-white mb-3">Get in Touch</h1>
          <p className="text-cream-300/70 max-w-lg mx-auto">Have a question, feedback, or bulk order inquiry? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="page-container py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="font-display font-semibold text-2xl text-brown-900 mb-6">Contact Information</h2>
            <div className="space-y-5">
              {[
                { icon: FiMapPin, title: 'Visit Us', detail: 'MakhanaVerse HQ, Connaught Place, New Delhi — 110001' },
                { icon: FiPhone, title: 'Call Us', detail: '+91 12345 67890', href: 'tel:+911234567890' },
                { icon: FiMail, title: 'Email Us', detail: 'hello@makhanaverse.in', href: 'mailto:hello@makhanaverse.in' },
              ].map(({ icon: Icon, title, detail, href }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-11 h-11 bg-gold-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-gold-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-brown-900 text-sm">{title}</p>
                    {href ? (
                      <a href={href} className="text-brown-700/70 hover:text-gold-600 transition-colors text-sm">{detail}</a>
                    ) : (
                      <p className="text-brown-700/70 text-sm">{detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 bg-gold-50 rounded-2xl border border-gold-100">
              <h3 className="font-semibold text-brown-900 mb-2">Business Hours</h3>
              <div className="text-sm text-brown-700/70 space-y-1">
                <div className="flex justify-between"><span>Monday – Friday</span><span>9:00 AM – 6:00 PM</span></div>
                <div className="flex justify-between"><span>Saturday</span><span>10:00 AM – 4:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="card p-7">
            {sent ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-forest-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiCheck size={28} className="text-forest-500" />
                </div>
                <h3 className="font-display font-semibold text-xl text-brown-900 mb-2">Message Sent!</h3>
                <p className="text-brown-700/60">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="font-display font-semibold text-xl text-brown-900 mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Name *</label>
                      <input {...register('name', { required: true })} className="input-field" placeholder="Rahul Sharma" />
                    </div>
                    <div>
                      <label className="label">Email *</label>
                      <input {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })} type="email" className="input-field" placeholder="you@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Subject</label>
                    <input {...register('subject')} className="input-field" placeholder="How can we help?" />
                  </div>
                  <div>
                    <label className="label">Message *</label>
                    <textarea {...register('message', { required: true })} rows={5} className="input-field resize-none" placeholder="Tell us more..." />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center gap-2">
                    <FiSend size={15} /> Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
