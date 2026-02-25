const KEYS = {
  ENROLLED: 'learnhub_enrolled',
  PROGRESS: 'learnhub_progress',
  FAVORITES: 'learnhub_favorites',
  THEME: 'learnhub_theme',
  USER: 'learnhub_user',
  REVIEWS: 'learnhub_reviews',
  ACTIVITY: 'learnhub_activity',
  PREFS: 'learnhub_prefs',
};

export const storage = {
  get: (key) => {
    try {
      const val = localStorage.getItem(KEYS[key] || key);
      return val ? JSON.parse(val) : null;
    } catch { return null; }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(KEYS[key] || key, JSON.stringify(value));
    } catch (e) { console.error('Storage error:', e); }
  },
  remove: (key) => {
    // eslint-disable-next-line no-empty
    try { localStorage.removeItem(KEYS[key] || key); } catch {}
  },
};

export const enrolledStorage = {
  getAll: () => storage.get('ENROLLED') || [],
  add: (courseId) => {
    const enrolled = enrolledStorage.getAll();
    if (!enrolled.includes(courseId)) {
      storage.set('ENROLLED', [...enrolled, courseId]);
    }
  },
  remove: (courseId) => {
    const enrolled = enrolledStorage.getAll().filter(id => id !== courseId);
    storage.set('ENROLLED', enrolled);
  },
  isEnrolled: (courseId) => enrolledStorage.getAll().includes(courseId),
};

export const progressStorage = {
  getAll: () => storage.get('PROGRESS') || {},
  getCourse: (courseId) => {
    const all = progressStorage.getAll();
    return all[courseId] || { completedLessons: [], lastLesson: null };
  },
  markLesson: (courseId, lessonId, completed) => {
    const all = progressStorage.getAll();
    const course = all[courseId] || { completedLessons: [], lastLesson: null };
    if (completed && !course.completedLessons.includes(lessonId)) {
      course.completedLessons = [...course.completedLessons, lessonId];
    } else if (!completed) {
      course.completedLessons = course.completedLessons.filter(id => id !== lessonId);
    }
    course.lastLesson = lessonId;
    storage.set('PROGRESS', { ...all, [courseId]: course });
  },
  setLastLesson: (courseId, lessonId) => {
    const all = progressStorage.getAll();
    const course = all[courseId] || { completedLessons: [], lastLesson: null };
    storage.set('PROGRESS', { ...all, [courseId]: { ...course, lastLesson: lessonId } });
  },
};

export const favoritesStorage = {
  getAll: () => storage.get('FAVORITES') || [],
  toggle: (courseId) => {
    const favs = favoritesStorage.getAll();
    const newFavs = favs.includes(courseId)
      ? favs.filter(id => id !== courseId)
      : [...favs, courseId];
    storage.set('FAVORITES', newFavs);
    return !favs.includes(courseId);
  },
  isFavorite: (courseId) => favoritesStorage.getAll().includes(courseId),
};

export const activityStorage = {
  getAll: () => storage.get('ACTIVITY') || [],
  add: (activity) => {
    const all = activityStorage.getAll();
    const newActivity = [{ ...activity, timestamp: Date.now() }, ...all].slice(0, 20);
    storage.set('ACTIVITY', newActivity);
  },
};

export const reviewsStorage = {
  getAll: () => storage.get('REVIEWS') || {},
  addReview: (courseId, review) => {
    const all = reviewsStorage.getAll();
    const courseReviews = all[courseId] || [];
    storage.set('REVIEWS', {
      ...all,
      [courseId]: [{ ...review, id: `ur_${Date.now()}`, date: new Date().toISOString().split('T')[0] }, ...courseReviews]
    });
  },
  getCourse: (courseId) => {
    return reviewsStorage.getAll()[courseId] || [];
  },
};