import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiShoppingBag, FiHeart, FiMapPin, FiLock, FiEdit, FiTrash2, FiCheck, FiPlus } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { authAPI, userAPI, orderAPI } from '../services/api';
import { updateUser } from '../redux/slices/authSlice';
import { formatPrice, formatDate, getOrderStatusColor } from '../utils/helpers';

const TABS = [
  { id: 'orders', label: 'My Orders', icon: FiShoppingBag },
  { id: 'profile', label: 'Profile', icon: FiUser },
  { id: 'addresses', label: 'Addresses', icon: FiMapPin },
  { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
  { id: 'security', label: 'Security', icon: FiLock },
];

export default function Dashboard() {
  const dispatch = useDispatch();
  const qc = useQueryClient();
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState('orders');
  const [addingAddress, setAddingAddress] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { name: user?.name, phone: user?.phone } });
  const { register: rAddr, handleSubmit: hAddr, reset: resetAddr } = useForm();
  const { register: rPwd, handleSubmit: hPwd, watch, reset: resetPwd } = useForm();
  const newPwd = watch('newPassword');

  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: () => orderAPI.getMyOrders().then((r) => r.data),
    enabled: activeTab === 'orders',
  });

  const { data: wishlistData } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => userAPI.getWishlist().then((r) => r.data),
    enabled: activeTab === 'wishlist',
  });

  const updateProfileMut = useMutation({
    mutationFn: (data) => userAPI.updateProfile(data),
    onSuccess: ({ data }) => { dispatch(updateUser(data.user)); toast.success('Profile updated!'); },
    onError: (err) => toast.error(err?.message || 'Update failed'),
  });

  const addAddressMut = useMutation({
    mutationFn: (data) => userAPI.addAddress(data),
    onSuccess: ({ data }) => { dispatch(updateUser({ addresses: data.addresses })); toast.success('Address added!'); setAddingAddress(false); resetAddr(); },
    onError: (err) => toast.error(err?.message || 'Failed to add address'),
  });

  const deleteAddressMut = useMutation({
    mutationFn: (id) => userAPI.deleteAddress(id),
    onSuccess: ({ data }) => { dispatch(updateUser({ addresses: data.addresses })); toast.success('Address removed'); },
  });

  const updatePasswordMut = useMutation({
    mutationFn: (data) => authAPI.updatePassword(data),
    onSuccess: () => { toast.success('Password updated!'); resetPwd(); },
    onError: (err) => toast.error(err?.message || 'Failed to update password'),
  });

  return (
    <>
      <Helmet><title>My Account — MakhanaVerse</title></Helmet>
      <div className="page-container py-10">
        <h1 className="font-display font-bold text-3xl text-brown-900 mb-8">My Account</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-60 flex-shrink-0">
            <div className="card p-4">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-cream-200">
                <div className="w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center flex-shrink-0">
                  {user?.avatar ? <img src={user.avatar} alt="" className="w-full h-full rounded-xl object-cover" /> : <span className="text-white font-bold text-lg">{user?.name?.[0]?.toUpperCase()}</span>}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-brown-900 truncate">{user?.name}</p>
                  <p className="text-xs text-brown-700/50 truncate">{user?.email}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => setActiveTab(id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === id ? 'bg-gold-50 text-gold-700' : 'text-brown-700 hover:bg-cream-100'}`}>
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>

                {/* ORDERS */}
                {activeTab === 'orders' && (
                  <div className="space-y-4">
                    <h2 className="font-display font-semibold text-xl text-brown-900">My Orders</h2>
                    {ordersLoading ? <p className="text-brown-700/50">Loading orders...</p> :
                      ordersData?.orders?.length === 0 ? (
                        <div className="card p-10 text-center">
                          <FiShoppingBag size={40} className="text-brown-700/20 mx-auto mb-3" />
                          <p className="text-brown-700/60">No orders yet</p>
                          <Link to="/shop" className="btn-primary mt-4 inline-flex">Shop Now</Link>
                        </div>
                      ) : (
                        ordersData?.orders?.map((order) => (
                          <div key={order._id} className="card p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <p className="text-xs text-brown-700/50 font-mono">#{order._id.slice(-8).toUpperCase()}</p>
                                <p className="text-xs text-brown-700/50">{formatDate(order.createdAt)}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`badge ${getOrderStatusColor(order.orderStatus)} capitalize`}>{order.orderStatus}</span>
                                <Link to={`/order/${order._id}`} className="text-xs text-gold-600 hover:text-gold-700 font-medium">View →</Link>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {order.orderItems?.slice(0, 3).map((item) => (
                                <img key={item._id} src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover border border-cream-200" />
                              ))}
                              {order.orderItems?.length > 3 && <div className="w-10 h-10 rounded-lg bg-cream-200 flex items-center justify-center text-xs text-brown-700/60 font-medium">+{order.orderItems.length - 3}</div>}
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-brown-700/60">{order.orderItems?.length} items</span>
                              <span className="font-bold text-brown-900">{formatPrice(order.totalAmount)}</span>
                            </div>
                          </div>
                        ))
                      )
                    }
                  </div>
                )}

                {/* PROFILE */}
                {activeTab === 'profile' && (
                  <div className="card p-6">
                    <h2 className="font-display font-semibold text-xl text-brown-900 mb-5">Edit Profile</h2>
                    <form onSubmit={handleSubmit((data) => updateProfileMut.mutate(data))} className="space-y-4 max-w-md">
                      <div>
                        <label className="label">Full Name</label>
                        <input {...register('name', { required: true })} className="input-field" />
                      </div>
                      <div>
                        <label className="label">Phone</label>
                        <input {...register('phone')} className="input-field" placeholder="9876543210" />
                      </div>
                      <div>
                        <label className="label">Email</label>
                        <input value={user?.email} disabled className="input-field opacity-60 cursor-not-allowed" />
                        <p className="text-xs text-brown-700/40 mt-1">Email cannot be changed</p>
                      </div>
                      <button type="submit" disabled={updateProfileMut.isPending} className="btn-primary">
                        {updateProfileMut.isPending ? 'Saving...' : 'Save Changes'}
                      </button>
                    </form>
                  </div>
                )}

                {/* ADDRESSES */}
                {activeTab === 'addresses' && (
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="font-display font-semibold text-xl text-brown-900">Saved Addresses</h2>
                      <button onClick={() => setAddingAddress(!addingAddress)} className="btn-primary text-sm px-4 py-2 gap-1.5">
                        <FiPlus size={14} /> Add New
                      </button>
                    </div>
                    {addingAddress && (
                      <form onSubmit={hAddr((data) => addAddressMut.mutate(data))} className="card p-5 mb-4 border-2 border-gold-200">
                        <h3 className="font-semibold text-brown-900 mb-4">New Address</h3>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          {[['name','Full Name','col-span-1'],['phone','Phone','col-span-1'],['addressLine1','Address Line 1','col-span-2'],['addressLine2','Address Line 2 (optional)','col-span-2'],['city','City','col-span-1'],['state','State','col-span-1'],['pincode','Pincode','col-span-1']].map(([field, label, span]) => (
                            <div key={field} className={span}>
                              <label className="label">{label}</label>
                              <input {...rAddr(field, { required: !field.includes('2') && field !== 'state' })} className="input-field text-sm" placeholder={label} />
                            </div>
                          ))}
                        </div>
                        <div className="flex gap-2 mt-4">
                          <button type="submit" disabled={addAddressMut.isPending} className="btn-primary text-sm px-4 py-2">{addAddressMut.isPending ? 'Saving...' : 'Save Address'}</button>
                          <button type="button" onClick={() => setAddingAddress(false)} className="btn-ghost text-sm">Cancel</button>
                        </div>
                      </form>
                    )}
                    <div className="space-y-3">
                      {user?.addresses?.length === 0 && !addingAddress && <p className="text-brown-700/50 text-center py-8">No saved addresses</p>}
                      {user?.addresses?.map((addr) => (
                        <div key={addr._id} className="card p-4 flex items-start gap-3">
                          <FiMapPin className="text-gold-500 mt-0.5 flex-shrink-0" size={16} />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-brown-900 text-sm">{addr.name}</p>
                              {addr.isDefault && <span className="badge-gold text-[10px]">Default</span>}
                            </div>
                            <p className="text-sm text-brown-700/70 mt-0.5">{addr.phone}</p>
                            <p className="text-sm text-brown-700/70">{addr.addressLine1}, {addr.city}, {addr.state} — {addr.pincode}</p>
                          </div>
                          <button onClick={() => deleteAddressMut.mutate(addr._id)} className="text-brown-700/30 hover:text-red-500 transition-colors">
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* WISHLIST */}
                {activeTab === 'wishlist' && (
                  <div>
                    <h2 className="font-display font-semibold text-xl text-brown-900 mb-5">My Wishlist</h2>
                    {wishlistData?.wishlist?.length === 0 ? (
                      <div className="card p-10 text-center">
                        <FiHeart size={40} className="text-brown-700/20 mx-auto mb-3" />
                        <p className="text-brown-700/60">Your wishlist is empty</p>
                        <Link to="/shop" className="btn-primary mt-4 inline-flex">Browse Products</Link>
                      </div>
                    ) : (
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {wishlistData?.wishlist?.map((product) => (
                          <Link key={product._id} to={`/product/${product.slug}`} className="card p-3 flex gap-3 hover:shadow-card-hover transition-all group">
                            <img src={product.images?.[0]?.url || ''} alt={product.name} className="w-16 h-16 rounded-xl object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-brown-900 group-hover:text-gold-600 transition-colors text-sm line-clamp-1">{product.name}</p>
                              <p className="text-sm font-bold text-brown-900 mt-1">{formatPrice(product.discountPrice || product.price)}</p>
                              {product.stock === 0 && <p className="text-xs text-red-500 mt-0.5">Out of stock</p>}
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* SECURITY */}
                {activeTab === 'security' && (
                  <div className="card p-6 max-w-md">
                    <h2 className="font-display font-semibold text-xl text-brown-900 mb-5">Change Password</h2>
                    <form onSubmit={hPwd((data) => updatePasswordMut.mutate(data))} className="space-y-4">
                      <div>
                        <label className="label">Current Password</label>
                        <input {...rPwd('currentPassword', { required: true })} type="password" className="input-field" placeholder="Current password" />
                      </div>
                      <div>
                        <label className="label">New Password</label>
                        <input {...rPwd('newPassword', { required: true, minLength: { value: 6, message: 'Min 6 characters' } })} type="password" className="input-field" placeholder="New password" />
                      </div>
                      <div>
                        <label className="label">Confirm New Password</label>
                        <input {...rPwd('confirmPassword', { validate: (v) => v === newPwd || 'Passwords do not match' })} type="password" className="input-field" placeholder="Confirm new password" />
                      </div>
                      <button type="submit" disabled={updatePasswordMut.isPending} className="btn-primary">
                        {updatePasswordMut.isPending ? 'Updating...' : 'Update Password'}
                      </button>
                    </form>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}
