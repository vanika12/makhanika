import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { FiFilter, FiGrid, FiList, FiSearch, FiX, FiChevronDown } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ui/LoadingSpinner';

const CATEGORIES = [
  { value: '', label: 'All' },
  { value: 'classic', label: 'Classic' },
  { value: 'flavored', label: 'Flavored' },
  { value: 'premium', label: 'Premium' },
  { value: 'gift-pack', label: 'Gift Packs' },
  { value: 'combo', label: 'Combos' },
];

const FLAVORS = [
  { value: '', label: 'All Flavors' },
  { value: 'peri-peri', label: 'Peri Peri' },
  { value: 'pudina', label: 'Pudina' },
  { value: 'cheese', label: 'Cheese' },
  { value: 'himalayan-salt', label: 'Himalayan Salt' },
  { value: 'caramel', label: 'Caramel' },
  { value: 'classic-roasted', label: 'Classic Roasted' },
  { value: 'masala', label: 'Masala' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'bestseller', label: 'Best Selling' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchParams.get('search') || '');

  const page = Number(searchParams.get('page') || 1);
  const sort = searchParams.get('sort') || 'newest';
  const category = searchParams.get('category') || '';
  const flavor = searchParams.get('flavor') || '';
  const search = searchParams.get('search') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const updateParam = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    p.delete('page');
    setSearchParams(p);
  };

  const { data, isLoading } = useQuery({
    queryKey: ['products', { page, sort, category, flavor, search, minPrice, maxPrice }],
    queryFn: () => productAPI.getAll({ page, sort, category, flavor, search, minPrice, maxPrice, limit: 12 }).then((r) => r.data),
    keepPreviousData: true,
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam('search', localSearch);
  };

  const clearFilters = () => {
    setSearchParams({ sort: 'newest' });
    setLocalSearch('');
  };

  const hasActiveFilters = category || flavor || search || minPrice || maxPrice;

  return (
    <>
      <Helmet>
        <title>Shop — MakhanaVerse Premium Makhana</title>
        <meta name="description" content="Browse our full collection of premium handcrafted makhana flavors. Filter by category, flavor, and price." />
      </Helmet>

      {/* Page Header */}
      <div className="bg-brown-900 py-12">
        <div className="page-container">
          <h1 className="font-display font-bold text-4xl text-white mb-2">Our Collection</h1>
          <p className="text-cream-300/70">
            {data?.pagination?.total || '—'} products available
          </p>
        </div>
      </div>

      <div className="page-container py-8">
        {/* Search & Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <form onSubmit={handleSearchSubmit} className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-700/40" size={16} />
            <input
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search makhana flavors..."
              className="input-field pl-10 pr-4"
            />
            {localSearch && (
              <button type="button" onClick={() => { setLocalSearch(''); updateParam('search', ''); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-700/40 hover:text-brown-900">
                <FiX size={15} />
              </button>
            )}
          </form>

          <div className="flex gap-2">
            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="input-field appearance-none pr-8 py-2.5 cursor-pointer min-w-[160px]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-700/50 pointer-events-none" size={14} />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all ${filtersOpen ? 'bg-gold-500 text-white border-gold-500' : 'border-cream-300 text-brown-800 hover:border-gold-400'}`}
            >
              <FiFilter size={15} />
              Filters
              {hasActiveFilters && <span className="w-2 h-2 bg-red-500 rounded-full" />}
            </button>

            {/* View Mode */}
            <div className="flex border border-cream-300 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode('grid')} className={`p-2.5 ${viewMode === 'grid' ? 'bg-gold-500 text-white' : 'text-brown-700 hover:bg-cream-100'} transition-colors`}>
                <FiGrid size={15} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2.5 ${viewMode === 'list' ? 'bg-gold-500 text-white' : 'text-brown-700 hover:bg-cream-100'} transition-colors`}>
                <FiList size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="bg-white rounded-2xl p-5 border border-cream-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Category */}
                <div>
                  <p className="label">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => (
                      <button key={c.value} onClick={() => updateParam('category', c.value)} className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${category === c.value ? 'bg-gold-500 text-white border-gold-500' : 'border-cream-300 text-brown-700 hover:border-gold-400'}`}>
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Flavor */}
                <div>
                  <p className="label">Flavor</p>
                  <div className="flex flex-wrap gap-2">
                    {FLAVORS.map((f) => (
                      <button key={f.value} onClick={() => updateParam('flavor', f.value)} className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${flavor === f.value ? 'bg-gold-500 text-white border-gold-500' : 'border-cream-300 text-brown-700 hover:border-gold-400'}`}>
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <p className="label">Price Range</p>
                  <div className="flex gap-2 items-center">
                    <input
                      type="number"
                      placeholder="Min ₹"
                      value={minPrice}
                      onChange={(e) => updateParam('minPrice', e.target.value)}
                      className="input-field text-sm py-2"
                    />
                    <span className="text-brown-700/40">—</span>
                    <input
                      type="number"
                      placeholder="Max ₹"
                      value={maxPrice}
                      onChange={(e) => updateParam('maxPrice', e.target.value)}
                      className="input-field text-sm py-2"
                    />
                  </div>
                </div>

                {/* Clear */}
                <div className="flex items-end">
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
                      <FiX size={14} /> Clear All Filters
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active filter chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-5">
            {category && <span className="badge-gold gap-1 py-1 px-3">Category: {category} <button onClick={() => updateParam('category', '')}><FiX size={11} /></button></span>}
            {flavor && <span className="badge-gold gap-1 py-1 px-3">Flavor: {flavor} <button onClick={() => updateParam('flavor', '')}><FiX size={11} /></button></span>}
            {search && <span className="badge-gold gap-1 py-1 px-3">Search: {search} <button onClick={() => { setLocalSearch(''); updateParam('search', ''); }}><FiX size={11} /></button></span>}
          </div>
        )}

        {/* Products Grid */}
        {isLoading ? (
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
            {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : data?.products?.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="font-display font-semibold text-2xl text-brown-900 mb-2">No products found</h3>
            <p className="text-brown-700/60 mb-6">Try adjusting your filters or search term</p>
            <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
          </div>
        ) : (
          <motion.div
            layout
            className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}
          >
            {data?.products?.map((p) => (
              <motion.div key={p._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ProductCard product={p} viewMode={viewMode} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {data?.pagination && data.pagination.pages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => updateParam('page', String(page - 1))}
              disabled={page === 1}
              className="btn-ghost text-sm disabled:opacity-40"
            >
              Previous
            </button>
            {Array.from({ length: data.pagination.pages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setSearchParams((prev) => { const n = new URLSearchParams(prev); n.set('page', p); return n; })}
                className={`w-9 h-9 rounded-xl font-medium text-sm transition-all ${p === page ? 'bg-gold-500 text-white shadow-gold' : 'hover:bg-cream-200 text-brown-800'}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => updateParam('page', String(page + 1))}
              disabled={page === data.pagination.pages}
              className="btn-ghost text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
}
