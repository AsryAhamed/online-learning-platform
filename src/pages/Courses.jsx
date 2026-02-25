import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import CourseList from '../components/courses/CourseList';
import CourseFilters from '../components/courses/CourseFilters';
import CourseSearch from '../components/courses/CourseSearch';
import CourseCard from '../components/courses/CourseCard';
import { filterCourses } from '../utils/courseUtils';
import { HiOutlineHeart } from 'react-icons/hi';

const DEFAULT_FILTERS = {
  category: 'All', difficulty: 'All', price: 'All',
  rating: '', sort: '', search: '',
};

export default function Courses() {
  const { courses, favorites } = useApp();
  // eslint-disable-next-line no-unused-vars
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    category: searchParams.get('category') || 'All',
    search: searchParams.get('search') || '',
  }));
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'all');

  useEffect(() => {
    if (searchParams.get('search')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFilters(f => ({ ...f, search: searchParams.get('search') }));
    }
  }, [searchParams]);

  const filtered = useMemo(() => filterCourses(courses, filters), [courses, filters]);
  const favoriteCourses = useMemo(() => courses.filter(c => favorites.includes(c.id)), [courses, favorites]);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <CourseSearch value={filters.search} onChange={v => setFilters(f => ({ ...f, search: v }))} />
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                All Courses
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'favorites' ? 'bg-red-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                <HiOutlineHeart /> Favorites {favorites.length > 0 && `(${favorites.length})`}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'favorites' ? (
          <div>
            <h2 className="section-title mb-6">My Favorites</h2>
            <CourseList courses={favoriteCourses} emptyMessage="No favorites yet. Heart a course to save it!" />
          </div>
        ) : (
          <div className="space-y-6">
            <CourseFilters
              filters={filters}
              onChange={setFilters}
              onReset={resetFilters}
              resultCount={filtered.length}
            />
            <CourseList courses={filtered} emptyMessage="No courses match your filters." />
          </div>
        )}
      </div>
    </main>
  );
}