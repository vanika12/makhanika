import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { authAPI } from '../services/api';
import { setCredentials } from '../redux/slices/authSlice';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async ({ password }) => {
    setLoading(true);
    try {
      const { data } = await authAPI.resetPassword(token, password);
      dispatch(setCredentials({ user: data.user || {}, token: data.token }));
      toast.success('Password reset successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err?.message || 'Reset link is invalid or expired');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet><title>Reset Password — MakhanaVerse</title></Helmet>
      <div className="min-h-screen bg-cream-100 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
            <h1 className="font-display font-bold text-2xl text-brown-900 mb-2">Reset Password</h1>
            <p className="text-brown-700/60 mb-6 text-sm">Enter your new password below.</p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="label">New Password</label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                  <input {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })} type={showPassword ? 'text' : 'password'} className="input-field pl-11 pr-11" placeholder="New password" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brown-700/40">
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
              </div>
              <div>
                <label className="label">Confirm New Password</label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
                  <input {...register('confirmPassword', { required: true, validate: (v) => v === password || 'Passwords do not match' })} type={showPassword ? 'text' : 'password'} className="input-field pl-11" placeholder="Confirm password" />
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
}
