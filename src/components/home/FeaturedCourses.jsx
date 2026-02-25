import { Link } from 'react-router-dom';
import CourseCard from '../courses/CourseCard';
import { HiArrowRight } from 'react-icons/hi';

export default function FeaturedCourses({ courses }) {
  const featured = courses.filter(c => c.featured).slice(0, 6);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-title">Featured Courses</h2>
            <p className="section-subtitle">Hand-picked by our expert team</p>
          </div>
          <Link to="/courses" className="flex items-center gap-1.5 text-primary-600 dark:text-primary-400 font-semibold hover:gap-3 transition-all text-sm">
            View all <HiArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}