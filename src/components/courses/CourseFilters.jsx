import { HiOutlineAdjustments, HiX } from 'react-icons/hi';

const CATEGORIES = ['All', 'Development', 'Data Science', 'Design'];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const PRICES = ['All', 'Free', 'Paid'];
const RATINGS = ['', '4.5', '4.0', '3.5'];
const SORTS = [
  { value: '', label: 'Most Relevant' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

export default function CourseFilters({ filters, onChange, onReset, resultCount }) {
  const set = (key, value) => onChange({ ...filters, [key]: value });
  const hasFilters = filters.category !== 'All' || filters.difficulty !== 'All' || filters.price !== 'All' || filters.rating || filters.sort;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <HiOutlineAdjustments className="text-primary-600 text-lg" />
          <h3 className="font-semibold text-gray-800 dark:text-white text-sm">Filters</h3>
          {resultCount !== undefined && (
            <span className="tag bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 ml-1">
              {resultCount} results
            </span>
          )}
        </div>
        {hasFilters && (
          <button onClick={onReset} className="text-xs text-gray-500 hover:text-red-500 flex items-center gap-1 transition-colors">
            <HiX className="text-sm" /> Reset
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-2 xl:grid-cols-2 gap-3">
        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Category</label>
          <select
            value={filters.category}
            onChange={e => set('category', e.target.value)}
            className="input-field !py-2 text-sm"
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Difficulty</label>
          <select
            value={filters.difficulty}
            onChange={e => set('difficulty', e.target.value)}
            className="input-field !py-2 text-sm"
          >
            {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Price</label>
          <select
            value={filters.price}
            onChange={e => set('price', e.target.value)}
            className="input-field !py-2 text-sm"
          >
            {PRICES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Min Rating</label>
          <select
            value={filters.rating}
            onChange={e => set('rating', e.target.value)}
            className="input-field !py-2 text-sm"
          >
            <option value="">Any</option>
            {RATINGS.filter(r => r).map(r => <option key={r} value={r}>⭐ {r}+</option>)}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Sort By</label>
          <select
            value={filters.sort}
            onChange={e => set('sort', e.target.value)}
            className="input-field !py-2 text-sm"
          >
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}