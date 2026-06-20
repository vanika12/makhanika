import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiX, FiStar } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { productAPI } from '../../services/api';
import { formatPrice } from '../../utils/helpers';

const EMPTY_FORM = {
  name: '', description: '', shortDescription: '', category: 'flavored', flavor: 'classic-roasted',
  price: '', discountPrice: '', stock: '', weight: '',
  featured: false, bestseller: false, newArrival: false,
  'nutritionFacts.calories': '', 'nutritionFacts.protein': '', 'nutritionFacts.carbohydrates': '',
  'nutritionFacts.fat': '', 'nutritionFacts.fiber': '', 'nutritionFacts.sodium': '',
  'nutritionFacts.servingSize': '',
};

export default function AdminProducts() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', page, search],
    queryFn: () => productAPI.adminGetAll({ page, limit: 15, search }).then((r) => r.data),
  });

  const createMut = useMutation({
    mutationFn: (formData) => productAPI.adminCreate(formData),
    onSuccess: () => { qc.invalidateQueries(['admin-products']); setModalOpen(false); reset(); setImageFiles([]); toast.success('Product created!'); },
    onError: (err) => toast.error(err?.message || 'Failed to create product'),
  });

  const updateMut = useMutation({
    mutationFn: ({ id, formData }) => productAPI.adminUpdate(id, formData),
    onSuccess: () => { qc.invalidateQueries(['admin-products']); setModalOpen(false); setEditProduct(null); reset(); toast.success('Product updated!'); },
    onError: (err) => toast.error(err?.message || 'Failed to update product'),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => productAPI.adminDelete(id),
    onSuccess: () => { qc.invalidateQueries(['admin-products']); toast.success('Product deleted'); },
    onError: (err) => toast.error(err?.message || 'Delete failed'),
  });

  const openCreateModal = () => { reset(EMPTY_FORM); setEditProduct(null); setImageFiles([]); setModalOpen(true); };
  const openEditModal = (product) => {
    setEditProduct(product);
    reset({
      ...product,
      'nutritionFacts.calories': product.nutritionFacts?.calories || '',
      'nutritionFacts.protein': product.nutritionFacts?.protein || '',
      'nutritionFacts.carbohydrates': product.nutritionFacts?.carbohydrates || '',
      'nutritionFacts.fat': product.nutritionFacts?.fat || '',
      'nutritionFacts.fiber': product.nutritionFacts?.fiber || '',
      'nutritionFacts.sodium': product.nutritionFacts?.sodium || '',
      'nutritionFacts.servingSize': product.nutritionFacts?.servingSize || '',
    });
    setModalOpen(true);
  };

  const onSubmit = (data) => {
    const formData = new FormData();
    const nutritionFacts = {};
    const cleanData = {};

    Object.entries(data).forEach(([key, val]) => {
      if (key.startsWith('nutritionFacts.')) {
        nutritionFacts[key.replace('nutritionFacts.', '')] = val;
      } else {
        cleanData[key] = val;
      }
    });

    Object.entries(cleanData).forEach(([k, v]) => {
      if (v !== undefined && v !== '') formData.append(k, v);
    });
    formData.append('nutritionFacts', JSON.stringify(nutritionFacts));
    imageFiles.forEach((f) => formData.append('images', f));

    if (editProduct) {
      updateMut.mutate({ id: editProduct._id, formData });
    } else {
      createMut.mutate(formData);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-xs">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-brown-700/40" size={15} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="input-field pl-9 text-sm py-2.5" />
        </div>
        <button onClick={openCreateModal} className="btn-primary text-sm gap-1.5">
          <FiPlus size={15} /> Add Product
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream-200 bg-cream-50">
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Product</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Category</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Price</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Stock</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Rating</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="py-3 px-4"><div className="skeleton h-4 rounded w-full" /></td>
                    ))}
                  </tr>
                ))
              ) : (
                data?.products?.map((product) => (
                  <tr key={product._id} className="hover:bg-cream-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={product.images?.[0]?.url || ''} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium text-brown-900 line-clamp-1">{product.name}</p>
                          <div className="flex gap-1 mt-0.5">
                            {product.featured && <span className="badge bg-gold-100 text-gold-700 text-[9px]">Featured</span>}
                            {product.bestseller && <span className="badge bg-forest-500/10 text-forest-600 text-[9px]">Bestseller</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 capitalize text-brown-700/70">{product.category}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-brown-900">{formatPrice(product.discountPrice || product.price)}</p>
                      {product.discountPrice && <p className="text-brown-700/40 line-through text-xs">{formatPrice(product.price)}</p>}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${product.stock > 10 ? 'text-forest-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-500'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <FiStar size={12} className="text-gold-500 fill-gold-500" />
                        <span className="text-brown-700">{product.rating?.toFixed(1)} ({product.numReviews})</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button onClick={() => openEditModal(product)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                          <FiEdit size={14} />
                        </button>
                        <button onClick={() => { if (confirm('Delete this product?')) deleteMut.mutate(product._id); }} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        {data?.pagination?.pages > 1 && (
          <div className="flex justify-end items-center gap-2 p-4 border-t border-cream-100">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40">Previous</button>
            <span className="text-sm text-brown-700/60">Page {page} of {data.pagination.pages}</span>
            <button onClick={() => setPage(p => p + 1)} disabled={page === data.pagination.pages} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40">Next</button>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-brown-900/50 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white rounded-2xl w-full max-w-2xl my-8 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between p-5 border-b border-cream-200">
                <h2 className="font-display font-semibold text-lg text-brown-900">{editProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button onClick={() => { setModalOpen(false); setEditProduct(null); }} className="text-brown-700/40 hover:text-brown-900 transition-colors">
                  <FiX size={20} />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4 overflow-y-auto max-h-[75vh]">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="label">Product Name *</label>
                    <input {...register('name', { required: 'Required' })} className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="label">Category *</label>
                    <select {...register('category', { required: true })} className="input-field text-sm">
                      {['classic','flavored','premium','gift-pack','combo'].map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label">Flavor</label>
                    <select {...register('flavor')} className="input-field text-sm">
                      {['peri-peri','pudina','cheese','himalayan-salt','caramel','classic-roasted','butter','masala','chocolate','other'].map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label">Price (₹) *</label>
                    <input {...register('price', { required: 'Required', min: 0 })} type="number" className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="label">Discount Price (₹)</label>
                    <input {...register('discountPrice')} type="number" className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="label">Stock *</label>
                    <input {...register('stock', { required: 'Required', min: 0 })} type="number" className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="label">Weight</label>
                    <input {...register('weight')} className="input-field text-sm" placeholder="e.g., 70g" />
                  </div>
                  <div className="col-span-2">
                    <label className="label">Short Description</label>
                    <input {...register('shortDescription')} className="input-field text-sm" />
                  </div>
                  <div className="col-span-2">
                    <label className="label">Full Description *</label>
                    <textarea {...register('description', { required: 'Required' })} rows={3} className="input-field text-sm resize-none" />
                  </div>
                  <div className="col-span-2">
                    <p className="label">Flags</p>
                    <div className="flex gap-4">
                      {[['featured','Featured'],['bestseller','Best Seller'],['newArrival','New Arrival']].map(([k,l]) => (
                        <label key={k} className="flex items-center gap-2 text-sm text-brown-800 cursor-pointer">
                          <input {...register(k)} type="checkbox" className="w-4 h-4 accent-gold-500" />
                          {l}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <p className="label mb-2">Nutrition Facts</p>
                    <div className="grid grid-cols-2 gap-2">
                      {[['Calories','nutritionFacts.calories'],['Protein','nutritionFacts.protein'],['Carbohydrates','nutritionFacts.carbohydrates'],['Fat','nutritionFacts.fat'],['Fiber','nutritionFacts.fiber'],['Sodium','nutritionFacts.sodium'],['Serving Size','nutritionFacts.servingSize']].map(([l, k]) => (
                        <div key={k}>
                          <label className="text-xs text-brown-700/70 mb-1 block">{l}</label>
                          <input {...register(k)} className="input-field text-xs py-2" placeholder={l} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <label className="label">Product Images</label>
                    <input type="file" multiple accept="image/*" onChange={(e) => setImageFiles(Array.from(e.target.files))} className="text-sm text-brown-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-gold-50 file:text-gold-700 file:text-sm file:cursor-pointer hover:file:bg-gold-100" />
                    {imageFiles.length > 0 && <p className="text-xs text-brown-700/50 mt-1">{imageFiles.length} file(s) selected</p>}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={createMut.isPending || updateMut.isPending} className="btn-primary flex-1 justify-center">
                    {createMut.isPending || updateMut.isPending ? 'Saving...' : editProduct ? 'Update Product' : 'Create Product'}
                  </button>
                  <button type="button" onClick={() => { setModalOpen(false); setEditProduct(null); }} className="btn-ghost flex-1 justify-center">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
