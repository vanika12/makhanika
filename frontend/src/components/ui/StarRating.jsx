import { FiStar } from 'react-icons/fi';

export default function StarRating({ rating, size = 14, interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star) => (
        <button
          key={star}
          type={interactive ? 'button' : undefined}
          onClick={interactive && onChange ? () => onChange(star) : undefined}
          className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
          style={{ background: 'none', border: 'none', padding: 0 }}
        >
          <FiStar
            size={size}
            className={`${star <= Math.round(rating) ? 'text-gold-500 fill-gold-500' : 'text-cream-300 fill-cream-200'} ${interactive ? 'hover:text-gold-400' : ''} transition-colors`}
          />
        </button>
      ))}
    </div>
  );
}
