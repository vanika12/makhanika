import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const from = location.state?.from?.pathname || '/';

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet><title>Sign In — MakhanaVerse</title></Helmet>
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
              <h1 className="font-display font-bold text-3xl text-brown-900">Welcome Back</h1>
              <p className="text-brown-700/60 mt-2">Sign in to your account to continue</p>
            </div>

            <div className="card p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="label">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                    <input
                      {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                      type="email"
                      className="input-field pl-11"
                      placeholder="you@example.com"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <div className="flex justify-between mb-1.5">
                    <label className="label">Password</label>
                    <Link to="/forgot-password" className="text-xs text-gold-600 hover:text-gold-700 transition-colors">Forgot password?</Link>
                  </div>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                    <input
                      {...register('password', { required: 'Password is required' })}
                      type={showPassword ? 'text' : 'password'}
                      className="input-field pl-11 pr-11"
                      placeholder="Enter your password"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brown-700/40 hover:text-brown-700 transition-colors">
                      {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full justify-center py-3.5 text-base"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </div>
                  ) : 'Sign In'}
                </motion.button>
              </form>

              <p className="text-center text-sm text-brown-700/60 mt-6">
                Don't have an account?{' '}
                <Link to="/register" state={{ from: location.state?.from }} className="text-gold-600 hover:text-gold-700 font-semibold transition-colors">
                  Create one
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
