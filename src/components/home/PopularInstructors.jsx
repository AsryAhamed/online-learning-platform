import { Link } from 'react-router-dom';
import { HiOutlineAcademicCap, HiOutlineStar, HiOutlineUsers } from 'react-icons/hi';

export default function PopularInstructors({ instructors }) {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Learn from the Best</h2>
          <p className="section-subtitle">Expert instructors with real-world experience</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {instructors.map((instructor) => (
            <div key={instructor.id} className="card p-6 text-center hover:shadow-md transition-shadow">
              {/* Avatar */}
              <div className={`w-20 h-20 rounded-full ${instructor.avatarColor} text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg`}>
                {instructor.avatar}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg">{instructor.name}</h3>
              <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-2">{instructor.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">{instructor.bio}</p>
              {/* Stats */}
              <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-4">
                <span className="flex items-center gap-1">
                  <HiOutlineUsers className="text-primary-500" />
                  {(instructor.students / 1000).toFixed(0)}K students
                </span>
                <span className="flex items-center gap-1">
                  <HiOutlineStar className="text-yellow-400" />
                  {instructor.rating}
                </span>
                <span className="flex items-center gap-1">
                  <HiOutlineAcademicCap className="text-green-500" />
                  {instructor.courses} courses
                </span>
              </div>
              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                {instructor.expertise.map(tag => (
                  <span key={tag} className="tag bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}