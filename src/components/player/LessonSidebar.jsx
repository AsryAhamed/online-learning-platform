import { useState } from 'react';
import ProgressBar from '../common/ProgressBar';
import { calculateModuleProgress } from '../../utils/progressUtils';
import {
  HiCheckCircle, HiOutlineCheckCircle,
  HiChevronDown, HiChevronRight, HiPlay,
  HiLockClosed, HiOutlinePlay
} from 'react-icons/hi';

export default function LessonSidebar({ course, currentLessonId, completedLessons, onSelectLesson, isEnrolled }) {
  const [openModules, setOpenModules] = useState({ [course.modules[0]?.id]: true });

  const toggleModule = (id) => setOpenModules(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-bold text-gray-900 dark:text-white text-sm mb-3">{course.title}</h2>
        <ProgressBar
          value={completedLessons.length}
          max={course.modules.flatMap(m => m.lessons).length}
          size="sm"
          color="green"
        />
      </div>
      <div className="flex-1 overflow-y-auto">
        {course.modules.map((mod, mi) => {
          const modProgress = calculateModuleProgress(mod, completedLessons);
          const isOpen = openModules[mod.id];
          return (
            <div key={mod.id} className="border-b border-gray-100 dark:border-gray-800">
              {/* Module Header */}
              <button
                onClick={() => toggleModule(mod.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left"
              >
                <div className="flex-1 min-w-0 pr-2">
                  <div className="text-xs font-semibold text-gray-800 dark:text-gray-200 leading-snug mb-1">
                    Section {mi + 1}: {mod.title}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: `${modProgress}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 shrink-0">{modProgress}%</span>
                  </div>
                </div>
                {isOpen ? <HiChevronDown className="text-gray-400 shrink-0" /> : <HiChevronRight className="text-gray-400 shrink-0" />}
              </button>

              {/* Lessons */}
              {isOpen && (
                <div className="animate-fade-in">
                  {mod.lessons.map((lesson) => {
                    const isCompleted = completedLessons.includes(lesson.id);
                    const isCurrent = lesson.id === currentLessonId;
                    const isLocked = !isEnrolled && !lesson.free;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => !isLocked && onSelectLesson(lesson.id)}
                        disabled={isLocked}
                        className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors ${
                          isCurrent
                            ? 'bg-primary-50 dark:bg-primary-900/30 border-r-2 border-primary-600'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        } ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {isLocked ? (
                            <HiLockClosed className="text-gray-400 text-sm" />
                          ) : isCompleted ? (
                            <HiCheckCircle className="text-green-500 text-lg" />
                          ) : isCurrent ? (
                            <HiPlay className="text-primary-600 text-lg" />
                          ) : (
                            <HiOutlineCheckCircle className="text-gray-300 dark:text-gray-600 text-lg" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs leading-snug ${
                            isCurrent ? 'text-primary-700 dark:text-primary-300 font-semibold' :
                            'text-gray-700 dark:text-gray-300'
                          }`}>
                            {lesson.title}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-gray-400">{lesson.duration}</span>
                            {lesson.free && !isEnrolled && (
                              <span className="tag bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs">Preview</span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}