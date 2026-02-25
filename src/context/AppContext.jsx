// eslint-disable-next-line no-unused-vars
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  enrolledStorage,
  progressStorage,
  favoritesStorage,
  activityStorage,
  storage,
} from '../utils/localStorage';
import coursesData from '../data/courses.json';

const AppContext = createContext();

const DEFAULT_USER = {
  name: 'Alex Student',
  email: 'alex@learnhub.io',
  bio: 'Passionate learner exploring the world of tech and design.',
  avatar: null,
  avatarInitials: 'AS',
  socialLinks: { twitter: '', linkedin: '', github: '' },
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => storage.get('USER') || DEFAULT_USER);
  const [enrolled, setEnrolled] = useState(() => enrolledStorage.getAll());
  const [progress, setProgress] = useState(() => progressStorage.getAll());
  const [favorites, setFavorites] = useState(() => favoritesStorage.getAll());
  const [activity, setActivity] = useState(() => activityStorage.getAll());
  const [prefs, setPrefs] = useState(() => storage.get('PREFS') || { playbackSpeed: 1, notifications: true });

  const courses = coursesData.courses;
  const instructors = coursesData.instructors;

  const updateUser = useCallback((updates) => {
    const newUser = { ...user, ...updates };
    setUser(newUser);
    storage.set('USER', newUser);
  }, [user]);

  const enrollCourse = useCallback((courseId) => {
    enrolledStorage.add(courseId);
    setEnrolled(enrolledStorage.getAll());
    activityStorage.add({ type: 'enroll', courseId, message: `Enrolled in course` });
    setActivity(activityStorage.getAll());
  }, []);

  const unenrollCourse = useCallback((courseId) => {
    enrolledStorage.remove(courseId);
    setEnrolled(enrolledStorage.getAll());
  }, []);

  const isEnrolled = useCallback((courseId) => enrolled.includes(courseId), [enrolled]);

  const markLesson = useCallback((courseId, lessonId, completed) => {
    progressStorage.markLesson(courseId, lessonId, completed);
    setProgress(progressStorage.getAll());
    if (completed) {
      activityStorage.add({ type: 'lesson', courseId, lessonId, message: `Completed a lesson` });
      setActivity(activityStorage.getAll());
    }
  }, []);

  const getCourseProgress = useCallback((courseId) => {
    return progressStorage.getCourse(courseId);
  }, []);

  const toggleFavorite = useCallback((courseId) => {
    favoritesStorage.toggle(courseId);
    setFavorites(favoritesStorage.getAll());
  }, []);

  const isFavorite = useCallback((courseId) => favorites.includes(courseId), [favorites]);

  const updatePrefs = useCallback((updates) => {
    const newPrefs = { ...prefs, ...updates };
    setPrefs(newPrefs);
    storage.set('PREFS', newPrefs);
  }, [prefs]);

  const exportProgress = useCallback(() => {
    const data = {
      user,
      enrolled,
      progress,
      favorites,
      activity,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'learnhub-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [user, enrolled, progress, favorites, activity]);

  return (
    <AppContext.Provider value={{
      user, updateUser,
      courses, instructors,
      enrolled, enrollCourse, unenrollCourse, isEnrolled,
      progress, markLesson, getCourseProgress,
      favorites, toggleFavorite, isFavorite,
      activity,
      prefs, updatePrefs,
      exportProgress,
    }}>
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => useContext(AppContext);