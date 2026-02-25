import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import StarRating from '../common/StarRating';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import { getCourseProgress } from '../../utils/courseUtils';
import {
  HiOutlineHeart, HiHeart, HiOutlineClock,
  HiOutlineAcademicCap, HiOutlinePlay
} from 'react-icons/hi';

export default function CourseCard({ course, showProgress = false }) {
  const { isEnrolled, isFavorite, toggleFavorite, getCourseProgress: getProgress } = useApp();
  const enrolled = isEnrolled(course.id);
  const favorite = isFavorite(course.id);
  const courseProgress = getProgress(course.id);
  const progressPct = getCourseProgress(course, courseProgress.completedLessons);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(course.id);
  };

  return (
    <Link
      to={`/courses/${course.id}`}
      className="card card-hover block group focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-xl"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-video bg-gray-200 dark:bg-gray-700">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
            <HiOutlinePlay className="text-primary-600 text-xl ml-0.5" />
          </div>
        </div>
        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          {course.price === 0 && (
            <span className="tag bg-green-500 text-white text-xs font-semibold">Free</span>
          )}
          {course.featured && (
            <span className="tag bg-accent-500 text-white text-xs font-semibold">Featured</span>
          )}
        </div>
        {/* Favorite */}
        <button
          onClick={handleFavorite}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-2 right-2 p-1.5 bg-white/90 dark:bg-gray-900/90 rounded-full shadow transition-transform hover:scale-110 active:scale-95"
        >
          {favorite
            ? <HiHeart className="text-red-500 text-lg" />
            : <HiOutlineHeart className="text-gray-500 text-lg" />
          }
        </button>
        {/* Enrolled badge */}
        {enrolled && (
          <div className="absolute bottom-2 left-2 tag bg-primary-600 text-white text-xs">
            Enrolled
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge difficulty={course.difficulty} />
          <span className="text-xs text-gray-400 dark:text-gray-500">{course.category}</span>
        </div>

        <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug mb-1 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {course.title}
        </h3>

        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{course.instructor}</p>

        <div className="flex items-center gap-1 mb-3">
          <StarRating rating={course.rating} size="sm" count={course.reviewCount} />
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <HiOutlineClock className="shrink-0" /> {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <HiOutlineAcademicCap className="shrink-0" /> {course.totalLessons} lessons
          </span>
          <span className="font-bold text-gray-900 dark:text-white">
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </span>
        </div>

        {/* Progress for enrolled */}
        {enrolled && showProgress && (
          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
            <ProgressBar value={progressPct} max={100} size="sm" />
          </div>
        )}
      </div>
    </Link>
  );
}