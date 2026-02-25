import { HiOutlineSearch, HiX } from 'react-icons/hi';

export default function CourseSearch({ value, onChange }) {
  return (
    <div className="relative">
      <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search courses, instructors, topics..."
        className="input-field !pl-10 !pr-10"
        aria-label="Search courses"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <HiX />
        </button>
      )}
    </div>
  );
}