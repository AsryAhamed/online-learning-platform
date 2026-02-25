import { useApp } from '../../context/AppContext';
import { HiOutlineAcademicCap, HiOutlineBookmark, HiOutlinePlay } from 'react-icons/hi';

const ICONS = {
  enroll: HiOutlineAcademicCap,
  lesson: HiOutlinePlay,
  favorite: HiOutlineBookmark,
};

const COLORS = {
  enroll: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  lesson: 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400',
  favorite: 'bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400',
};

export default function RecentActivity() {
  const { activity, courses } = useApp();

  if (!activity.length) {
    return (
      <div className="card p-6 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">No recent activity yet. Start learning!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activity.slice(0, 8).map((item, idx) => {
        const Icon = ICONS[item.type] || HiOutlinePlay;
        const color = COLORS[item.type] || COLORS.lesson;
        const course = courses.find(c => c.id === item.courseId);
        const time = new Date(item.timestamp);
        const timeStr = time.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

        return (
          <div key={idx} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className={`p-2 rounded-lg shrink-0 ${color}`}>
              <Icon className="text-sm" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{item.message}</p>
              {course && <p className="text-xs text-gray-500 truncate">{course.title}</p>}
              <p className="text-xs text-gray-400 mt-0.5">{timeStr}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}