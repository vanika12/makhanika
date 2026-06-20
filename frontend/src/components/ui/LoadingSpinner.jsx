import { motion } from 'framer-motion';

export function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className={`${sizes[size]} border-2 border-cream-200 border-t-gold-500 rounded-full ${className}`}
    />
  );
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-cream-50/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-4">
      <div className="w-14 h-14 bg-gold-gradient rounded-2xl flex items-center justify-center shadow-gold animate-pulse-gold">
        <span className="text-white font-display font-bold text-2xl">M</span>
      </div>
      <LoadingSpinner size="lg" />
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="skeleton aspect-square" />
      <div className="p-4 space-y-2.5">
        <div className="skeleton h-5 rounded-lg w-3/4" />
        <div className="skeleton h-3 rounded w-full" />
        <div className="skeleton h-3 rounded w-2/3" />
        <div className="flex justify-between items-center mt-3">
          <div className="skeleton h-5 rounded w-1/3" />
          <div className="skeleton h-8 rounded-lg w-1/4" />
        </div>
      </div>
    </div>
  );
}
