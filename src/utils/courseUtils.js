export const filterCourses = (courses, filters) => {
  let result = [...courses];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (filters.category && filters.category !== 'All') {
    result = result.filter(c => c.category === filters.category);
  }

  if (filters.difficulty && filters.difficulty !== 'All') {
    result = result.filter(c => c.difficulty === filters.difficulty);
  }

  if (filters.price === 'Free') {
    result = result.filter(c => c.price === 0);
  } else if (filters.price === 'Paid') {
    result = result.filter(c => c.price > 0);
  }

  if (filters.rating) {
    result = result.filter(c => c.rating >= parseFloat(filters.rating));
  }

  switch (filters.sort) {
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'popular':
      result.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case 'newest':
      result.sort((a, b) => b.id - a.id);
      break;
    case 'price-low':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      result.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }

  return result;
};

export const getCourseProgress = (course, completedLessons) => {
  const allLessons = course.modules.flatMap(m => m.lessons);
  if (!allLessons.length) return 0;
  const completed = allLessons.filter(l => completedLessons.includes(l.id)).length;
  return Math.round((completed / allLessons.length) * 100);
};

export const getAllLessons = (course) => {
  return course.modules.flatMap((m, mi) =>
    m.lessons.map((l, li) => ({
      ...l,
      moduleTitle: m.title,
      moduleIndex: mi,
      lessonIndex: li,
      globalIndex: course.modules.slice(0, mi).reduce((acc, mod) => acc + mod.lessons.length, 0) + li,
    }))
  );
};

export const getRecommendations = (currentCourse, allCourses, limit = 3) => {
  return allCourses
    .filter(c => c.id !== currentCourse.id)
    .filter(c => c.category === currentCourse.category || c.instructorId === currentCourse.instructorId)
    .slice(0, limit);
};