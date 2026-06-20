import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only force-logout on 401 when the user already had a token (session expired).
    // Never redirect on 401 from login/register — those are credential errors,
    // not session errors, and should surface as normal toast errors to the user.
    if (error.response?.status === 401 && localStorage.getItem('token')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  verifyEmail: (token) => api.get(`/auth/verify-email/${token}`),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.put(`/auth/reset-password/${token}`, { password }),
  updatePassword: (data) => api.put('/auth/update-password', data),
};

export const productAPI = {
  getAll: (params) => api.get('/products', { params }),
  getBySlug: (slug) => api.get(`/products/slug/${slug}`),
  getById: (id) => api.get(`/products/${id}`),
  getFeatured: () => api.get('/products/featured'),
  getBestSellers: () => api.get('/products/bestsellers'),
  getSimilar: (id) => api.get(`/products/${id}/similar`),
  addReview: (id, data) => api.post(`/products/${id}/reviews`, data),
  adminGetAll: (params) => api.get('/products/admin/all', { params }),
  adminCreate: (data) => api.post('/products/admin/create', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  adminUpdate: (id, data) => api.put(`/products/admin/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  adminDelete: (id) => api.delete(`/products/admin/${id}`),
};

export const orderAPI = {
  create: (data) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my-orders'),
  getById: (id) => api.get(`/orders/${id}`),
  validateCoupon: (data) => api.post('/orders/validate-coupon', data),
  adminGetAll: (params) => api.get('/orders/admin/all', { params }),
  adminGetAnalytics: () => api.get('/orders/admin/analytics'),
  adminUpdateStatus: (id, data) => api.put(`/orders/admin/${id}/status`, data),
};

export const userAPI = {
  updateProfile: (data) => api.put('/users/profile', data),
  updateAvatar: (data) => api.put('/users/avatar', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getWishlist: () => api.get('/users/wishlist'),
  toggleWishlist: (productId) => api.put(`/users/wishlist/${productId}`),
  addAddress: (data) => api.post('/users/addresses', data),
  updateAddress: (id, data) => api.put(`/users/addresses/${id}`, data),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}`),
  adminGetAll: (params) => api.get('/users/admin/all', { params }),
  adminUpdate: (id, data) => api.put(`/users/admin/${id}`, data),
};

export const paymentAPI = {
  getRazorpayKey: () => api.get('/payments/razorpay-key'),
  createRazorpayOrder: (orderId) => api.post('/payments/create-razorpay-order', { orderId }),
  verifyRazorpayPayment: (data) => api.post('/payments/verify-razorpay-payment', data),
};

export default api;
