import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCredentials, logout } from '../redux/slices/authSlice';
import { clearCart } from '../redux/slices/cartSlice';
import { clearWishlist } from '../redux/slices/wishlistSlice';
import { authAPI } from '../services/api';
import { toast } from 'react-toastify';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token, isAuthenticated } = useSelector((state) => state.auth);

  const login = async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    dispatch(setCredentials({ user: data.user, token: data.token }));
    toast.success(`Welcome back, ${data.user.name}!`);
    return data;
  };

  const register = async (formData) => {
    const { data } = await authAPI.register(formData);
    dispatch(setCredentials({ user: data.user, token: data.token }));
    toast.success('Account created! Welcome to MakhanaVerse!');
    return data;
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    dispatch(clearWishlist());
    navigate('/');
    toast.info('Logged out successfully');
  };

  const isAdmin = user?.role === 'admin';

  return { user, token, isAuthenticated, isAdmin, login, register, logout: handleLogout };
};
