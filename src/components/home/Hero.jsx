import { Link } from 'react-router-dom';
import { HiOutlinePlay, HiOutlineStar, HiOutlineUsers, HiOutlineBookOpen } from 'react-icons/hi';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-blue-900 dark:from-gray-950 dark:via-primary-950 dark:to-gray-900 text-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              12 new courses added this week
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Learn Without
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-accent-400">
                Limits
              </span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-lg leading-relaxed">
              Access world-class courses in development, data science, and design. Learn at your own pace with expert instructors.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/courses" className="btn-primary text-base px-8 py-3 !bg-white !text-primary-700 hover:!bg-gray-50 shadow-lg">
                Browse Courses
              </Link>
              <Link to="/dashboard" className="flex items-center gap-2 px-6 py-3 border border-white/30 hover:border-white/60 rounded-lg font-semibold transition-all hover:bg-white/10">
                <HiOutlinePlay className="text-lg" /> My Learning
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 animate-fade-in">
            {[
              { icon: HiOutlineBookOpen, value: '12+', label: 'Expert Courses', color: 'from-purple-500 to-primary-600' },
              { icon: HiOutlineUsers, value: '170K+', label: 'Active Learners', color: 'from-blue-500 to-cyan-500' },
              { icon: HiOutlineStar, value: '4.8★', label: 'Average Rating', color: 'from-yellow-400 to-orange-500' },
              { icon: HiOutlinePlay, value: '100%', label: 'Free Access', color: 'from-green-400 to-emerald-500' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-colors">
                <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
                  <stat.icon className="text-white text-xl" />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}