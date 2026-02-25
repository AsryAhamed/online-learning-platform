import { useApp } from '../../context/AppContext';
import { getCourseProgress } from '../../utils/courseUtils';

const BADGES = [
  { id: 'first-enroll', icon: '🎯', title: 'First Step', desc: 'Enrolled in first course', condition: ({ enrolled }) => enrolled.length >= 1 },
  { id: 'five-lessons', icon: '📚', title: 'Bookworm', desc: 'Completed 5 lessons', condition: ({ totalCompleted }) => totalCompleted >= 5 },
  { id: 'ten-lessons', icon: '🚀', title: 'On Fire', desc: 'Completed 10 lessons', condition: ({ totalCompleted }) => totalCompleted >= 10 },
  { id: 'three-courses', icon: '🏆', title: 'Multi-Tasker', desc: 'Enrolled in 3+ courses', condition: ({ enrolled }) => enrolled.length >= 3 },
  { id: 'half-course', icon: '⭐', title: 'Halfway There', desc: 'Reached 50% in any course', condition: ({ maxProgress }) => maxProgress >= 50 },
  { id: 'favorited', icon: '❤️', title: 'Curator', desc: 'Saved 3+ courses to favorites', condition: ({ favorites }) => favorites.length >= 3 },
];

export default function Achievements() {
  const { enrolled, courses, getCourseProgress: getProgress, favorites } = useApp();

  const allCompleted = enrolled.flatMap(cId => {
    const p = getProgress(cId);
    return p.completedLessons;
  });
  const totalCompleted = allCompleted.length;
  const maxProgress = enrolled.reduce((max, cId) => {
    const course = courses.find(c => c.id === cId);
    if (!course) return max;
    const p = getProgress(cId);
    const pct = getCourseProgress(course, p.completedLessons);
    return Math.max(max, pct);
  }, 0);

  const ctx = { enrolled, favorites, totalCompleted, maxProgress };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {BADGES.map(badge => {
        const earned = badge.condition(ctx);
        return (
          <div
            key={badge.id}
            className={`card p-4 text-center transition-all ${earned ? 'border-yellow-300 dark:border-yellow-600 shadow-sm' : 'opacity-50 grayscale'}`}
          >
            <div className="text-3xl mb-2">{badge.icon}</div>
            <p className={`text-sm font-bold ${earned ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>{badge.title}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{badge.desc}</p>
            {earned && <span className="tag bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 mt-2 text-xs">Earned!</span>}
          </div>
        );
      })}
    </div>
  );
}