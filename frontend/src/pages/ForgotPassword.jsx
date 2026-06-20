import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';
import { authAPI } from '../services/api';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ email }) => {
    setLoading(true);
    try {
      await authAPI.forgotPassword(email);
      setSent(true);
    } catch (err) {
      toast.error(err?.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet><title>Forgot Password — MakhanaVerse</title></Helmet>
      <div className="min-h-screen bg-cream-100 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="card p-8">
              {sent ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-forest-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiCheck size={28} className="text-forest-500" />
                  </div>
                  <h2 className="font-display font-bold text-2xl text-brown-900 mb-2">Check Your Email</h2>
                  <p className="text-brown-700/60 mb-6">We've sent password reset instructions to your email address.</p>
                  <Link to="/login" className="btn-primary inline-flex">Back to Login</Link>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <Link to="/login" className="flex items-center gap-1.5 text-sm text-brown-700/60 hover:text-gold-600 transition-colors mb-4">
                      <FiArrowLeft size={14} /> Back to Login
                    </Link>
                    <h1 className="font-display font-bold text-2xl text-brown-900">Forgot Password?</h1>
                    <p className="text-brown-700/60 mt-2 text-sm">Enter your email and we'll send you reset instructions.</p>
                  </div>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <label className="label">Email Address</label>
                      <div className="relative">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                        <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })} type="email" className="input-field pl-11" placeholder="you@example.com" />
                      </div>
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                      {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
