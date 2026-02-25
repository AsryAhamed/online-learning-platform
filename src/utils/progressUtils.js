export const calculateModuleProgress = (module, completedLessons) => {
  if (!module.lessons.length) return 0;
  const completed = module.lessons.filter(l => completedLessons.includes(l.id)).length;
  return Math.round((completed / module.lessons.length) * 100);
};

export const getNextLesson = (course, currentLessonId) => {
  const allLessons = course.modules.flatMap(m => m.lessons);
  const idx = allLessons.findIndex(l => l.id === currentLessonId);
  return idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
};

export const getPrevLesson = (course, currentLessonId) => {
  const allLessons = course.modules.flatMap(m => m.lessons);
  const idx = allLessons.findIndex(l => l.id === currentLessonId);
  return idx > 0 ? allLessons[idx - 1] : null;
};

export const getLessonModule = (course, lessonId) => {
  for (const mod of course.modules) {
    if (mod.lessons.some(l => l.id === lessonId)) return mod;
  }
  return null;
};