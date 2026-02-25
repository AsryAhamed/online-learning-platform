import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ProgressBar from '../common/ProgressBar';
import { getCourseProgress } from '../../utils/courseUtils';
import { HiOutlinePlay, HiOutlineAcademicCap } from 'react-icons/hi';

export default function EnrolledCourses() {
  const { courses, enrolled, getCourseProgress: getProgress } = useApp();
  const enrolledCourses = courses.filter(c => enrolled.includes(c.id));

  if (!enrolledCourses.length) {
    return (
      <div className="card p-8 text-center">
        <HiOutlineAcademicCap className="text-5xl text-gray-300 dark:text-gray-600 mx-auto mb-3" />
        <h3 className="font-semibold text-gray-500 dark:text-gray-400">No courses yet</h3>
        <p className="text-sm text-gray-400 mt-1 mb-4">Start learning by enrolling in a course</p>
        <Link to="/courses" className="btn-primary inline-block text-sm">Browse Courses</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {enrolledCourses.map(course => {
        const progress = getProgress(course.id);
        const pct = getCourseProgress(course, progress.completedLessons);
        const totalLessons = course.modules.flatMap(m => m.lessons).length;

        return (
          <div key={course.id} className="card p-4 flex gap-4 hover:shadow-md transition-shadow">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-24 h-16 object-cover rounded-lg shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-0.5 truncate">{course.title}</h4>
              <p className="text-xs text-gray-500 mb-2">{course.instructor}</p>
              <ProgressBar value={pct} max={100} size="sm" showLabel={false} />
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-xs text-gray-500">{pct}% complete · {progress.completedLessons.length}/{totalLessons} lessons</span>
                <Link
                  to={`/courses/${course.id}/learn`}
                  className="flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400 font-semibold hover:underline"
                >
                  <HiOutlinePlay className="text-sm" />
                  {pct > 0 ? 'Continue' : 'Start'}
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}