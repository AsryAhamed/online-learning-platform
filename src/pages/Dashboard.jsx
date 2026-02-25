import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import EnrolledCourses from '../components/dashboard/EnrolledCourses';
import RecentActivity from '../components/dashboard/RecentActivity';
import Achievements from '../components/dashboard/Achievements';
import { getCourseProgress } from '../utils/courseUtils';
import { HiOutlineAcademicCap, HiOutlineFire, HiOutlineStar, HiOutlineBookOpen } from 'react-icons/hi';

export default function Dashboard() {
  const { user, enrolled, courses, getCourseProgress: getProgress, favorites } = useApp();

  const totalCompleted = enrolled.reduce((sum, cId) => {
    const p = getProgress(cId);
    return sum + p.completedLessons.length;
  }, 0);

  const avgProgress = enrolled.reduce((sum, cId) => {
    const course = courses.find(c => c.id === cId);
    if (!course) return sum;
    const p = getProgress(cId);
    return sum + getCourseProgress(course, p.completedLessons);
  }, 0) / (enrolled.length || 1);

  const stats = [
    { label: 'Enrolled Courses', value: enrolled.length, icon: HiOutlineBookOpen, color: 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' },
    { label: 'Lessons Completed', value: totalCompleted, icon: HiOutlineAcademicCap, color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
    { label: 'Avg. Progress', value: `${Math.round(avgProgress)}%`, icon: HiOutlineFire, color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' },
    { label: 'Saved Courses', value: favorites.length, icon: HiOutlineStar, color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' },
  ];

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
          <p className="section-subtitle">Track your progress and continue learning</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(stat => (
            <div key={stat.label} className="card p-5 flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="text-xl" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Courses */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">My Courses</h2>
              <Link to="/courses" className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium">Browse more</Link>
            </div>
            <EnrolledCourses />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Links */}
            <div className="card p-4">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Quick Actions</h2>
              <div className="space-y-2">
                <Link to="/courses" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm text-gray-700 dark:text-gray-300">
                  <HiOutlineBookOpen className="text-primary-500" /> Browse Courses
                </Link>
                <Link to="/profile" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm text-gray-700 dark:text-gray-300">
                  <HiOutlineAcademicCap className="text-green-500" /> Edit Profile
                </Link>
                <Link to="/courses?tab=favorites" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm text-gray-700 dark:text-gray-300">
                  <HiOutlineStar className="text-yellow-500" /> My Favorites
                </Link>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Recent Activity</h2>
              <RecentActivity />
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🏆 Achievements</h2>
          <Achievements />
        </div>
      </div>
    </main>
  );
}