import { HiStar, HiOutlineStar } from 'react-icons/hi';

export default function StarRating({ rating = 0, max = 5, size = 'md', showValue = true, count = null, interactive = false, onRate = null }) {
  const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' };

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const Icon = filled ? HiStar : HiOutlineStar;
          return (
            <button
              key={i}
              onClick={() => interactive && onRate && onRate(i + 1)}
              disabled={!interactive}
              className={`${sizes[size]} ${filled ? 'text-yellow-400' : 'text-gray-300'} ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
              aria-label={`Rate ${i + 1} stars`}
            >
              <Icon />
            </button>
          );
        })}
      </div>
      {showValue && (
        <span className={`font-semibold text-gray-800 dark:text-gray-200 ${sizes[size]}`}>{rating.toFixed(1)}</span>
      )}
      {count !== null && (
        <span className="text-gray-500 dark:text-gray-400 text-sm">({count.toLocaleString()})</span>
      )}
    </div>
  );
}