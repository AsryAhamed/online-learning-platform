import CourseCard from './CourseCard';
import { HiOutlineEmojiSad } from 'react-icons/hi';

export default function CourseList({ courses, showProgress = false, emptyMessage = 'No courses found.' }) {
  if (!courses.length) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <HiOutlineEmojiSad className="text-6xl text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">{emptyMessage}</h3>
        <p className="text-sm text-gray-400 mt-1">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} showProgress={showProgress} />
      ))}
    </div>
  );
}