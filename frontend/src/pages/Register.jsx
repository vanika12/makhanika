import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');
  const from = location.state?.from?.pathname || '/';

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await registerUser({ name: data.name, email: data.email, password: data.password, phone: data.phone });
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet><title>Create Account — MakhanaVerse</title></Helmet>
      <div className="min-h-screen bg-cream-100 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-gold">
                  <span className="text-white font-display font-bold text-xl">M</span>
                </div>
                <span className="font-display font-bold text-2xl text-brown-900">MakhanaVerse</span>
              </Link>
              <h1 className="font-display font-bold text-3xl text-brown-900">Create Account</h1>
              <p className="text-brown-700/60 mt-2">Join 50,000+ healthy snack lovers</p>
            </div>

            <div className="card p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="label">Full Name</label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                    <input {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Min 2 characters' } })} className="input-field pl-11" placeholder="Rahul Sharma" />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="label">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                    <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })} type="email" className="input-field pl-11" placeholder="you@example.com" />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="label">Phone Number</label>
                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                    <input {...register('phone')} className="input-field pl-11" placeholder="9876543210" />
                  </div>
                </div>

                <div>
                  <label className="label">Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                    <input {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })} type={showPassword ? 'text' : 'password'} className="input-field pl-11 pr-11" placeholder="Min 6 characters" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brown-700/40 hover:text-brown-700">
                      {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                </div>

                <div>
                  <label className="label">Confirm Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                    <input {...register('confirmPassword', { required: 'Please confirm password', validate: (v) => v === password || 'Passwords do not match' })} type={showPassword ? 'text' : 'password'} className="input-field pl-11" placeholder="Confirm your password" />
                  </div>
                  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
                </div>

                <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.98 }} className="btn-primary w-full justify-center py-3.5 text-base mt-2">
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating account...
                    </div>
                  ) : 'Create Account'}
                </motion.button>
              </form>

              <p className="text-center text-xs text-brown-700/50 mt-4">
                By creating an account, you agree to our{' '}
                <Link to="/terms" className="text-gold-600 hover:underline">Terms</Link> and{' '}
                <Link to="/privacy" className="text-gold-600 hover:underline">Privacy Policy</Link>
              </p>

              <p className="text-center text-sm text-brown-700/60 mt-4">
                Already have an account?{' '}
                <Link to="/login" className="text-gold-600 hover:text-gold-700 font-semibold transition-colors">Sign in</Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
