import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import LessonPlayer from '../components/player/LessonPlayer';
import LessonSidebar from '../components/player/LessonSidebar';
import LessonContent from '../components/player/LessonContent';
import ProgressBar from '../components/common/ProgressBar';
import { getCourseProgress } from '../utils/courseUtils';
import { getNextLesson, getPrevLesson } from '../utils/progressUtils';
import { progressStorage } from '../utils/localStorage';
import {
  HiOutlineCheckCircle, HiCheckCircle,
  HiChevronLeft, HiChevronRight,
  HiMenu, HiX, HiArrowLeft
} from 'react-icons/hi';

export default function CoursePlayer() {
  const { id } = useParams();
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();
  const { courses, isEnrolled, getCourseProgress: getProgress, markLesson, enrollCourse } = useApp();

  const course = courses.find(c => c.id === id);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentLessonId, setCurrentLessonId] = useState(null);

  useEffect(() => {
    if (course) {
      if (!isEnrolled(course.id)) {
        enrollCourse(course.id);
      }
      const savedProgress = getProgress(course.id);
      const firstLesson = course.modules[0]?.lessons[0];
      setCurrentLessonId(savedProgress.lastLesson || firstLesson?.id);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?.id]);

  if (!course) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Course not found</h2>
        <Link to="/courses" className="btn-primary inline-block mt-3">Browse Courses</Link>
      </div>
    </div>
  );

  const progress = getProgress(course.id);
  const progressPct = getCourseProgress(course, progress.completedLessons);
  const allLessons = course.modules.flatMap(m => m.lessons);
  const currentLesson = allLessons.find(l => l.id === currentLessonId) || allLessons[0];
  const isCompleted = currentLesson && progress.completedLessons.includes(currentLesson.id);
  const nextLesson = currentLesson ? getNextLesson(course, currentLesson.id) : null;
  const prevLesson = currentLesson ? getPrevLesson(course, currentLesson.id) : null;

  const handleSelectLesson = (lessonId) => {
    setCurrentLessonId(lessonId);
    progressStorage.setLastLesson(course.id, lessonId);
  };

  const handleMarkComplete = () => {
    if (currentLesson) {
      markLesson(course.id, currentLesson.id, !isCompleted);
    }
  };

  const handleNext = () => {
    if (nextLesson) {
      if (!isCompleted && currentLesson) markLesson(course.id, currentLesson.id, true);
      handleSelectLesson(nextLesson.id);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-white overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-3">
          <Link to={`/courses/${course.id}`} className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors">
            <HiArrowLeft className="text-lg" />
          </Link>
          <div className="w-px h-5 bg-gray-700" />
          <h1 className="text-sm font-semibold text-gray-200 truncate max-w-xs hidden sm:block">{course.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400">
            <span>{Math.round(progressPct)}% complete</span>
            <div className="w-32 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Player Area */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          <div className="max-w-4xl w-full mx-auto px-4 py-6 flex-1">
            {/* Video */}
            <LessonPlayer lesson={currentLesson} courseTitle={course.title} />

            {/* Controls */}
            <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
              <button
                onClick={() => prevLesson && handleSelectLesson(prevLesson.id)}
                disabled={!prevLesson}
                className="flex items-center gap-2 btn-secondary text-sm disabled:opacity-40"
              >
                <HiChevronLeft /> Previous
              </button>

              <button
                onClick={handleMarkComplete}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                  isCompleted
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                }`}
              >
                {isCompleted
                  ? <><HiCheckCircle className="text-lg" /> Completed</>
                  : <><HiOutlineCheckCircle className="text-lg" /> Mark Complete</>
                }
              </button>

              <button
                onClick={handleNext}
                disabled={!nextLesson}
                className="flex items-center gap-2 btn-primary text-sm disabled:opacity-40"
              >
                Next <HiChevronRight />
              </button>
            </div>

            {/* Lesson Notes */}
            <div className="mt-6">
              <LessonContent lesson={currentLesson} />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        {sidebarOpen && (
          <div className="w-80 shrink-0 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col animate-slide-in">
            <LessonSidebar
              course={course}
              currentLessonId={currentLesson?.id}
              completedLessons={progress.completedLessons}
              onSelectLesson={handleSelectLesson}
              isEnrolled={true}
            />
          </div>
        )}
      </div>
    </div>
  );
}