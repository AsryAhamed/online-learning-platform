// eslint-disable-next-line no-unused-vars
import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import StarRating from '../components/common/StarRating';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import Modal from '../components/common/Modal';
import CourseCard from '../components/courses/CourseCard';
import { getCourseProgress, getRecommendations } from '../utils/courseUtils';
import { reviewsStorage } from '../utils/localStorage';
import {
  HiOutlineClock, HiOutlineAcademicCap, HiOutlineCheck,
  HiChevronDown, HiChevronUp, HiOutlinePlay, HiLockClosed,
  HiOutlineHeart, HiHeart, HiStar
} from 'react-icons/hi';

const TABS = ['Overview', 'Curriculum', 'Reviews', 'Instructor'];

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, instructors, isEnrolled, enrollCourse, unenrollCourse, getCourseProgress: getProgress, isFavorite, toggleFavorite, courses: allCourses } = useApp();

  const course = courses.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState('Overview');
  const [openModules, setOpenModules] = useState({ [course?.modules[0]?.id]: true });
  const [reviewModal, setReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [localReviews, setLocalReviews] = useState(() => reviewsStorage.getCourse(id));

  if (!course) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Course not found</h2>
        <Link to="/courses" className="btn-primary mt-4 inline-block">Browse Courses</Link>
      </div>
    </div>
  );

  const enrolled = isEnrolled(course.id);
  const favorite = isFavorite(course.id);
  const progress = getProgress(course.id);
  const progressPct = getCourseProgress(course, progress.completedLessons);
  const instructor = instructors.find(i => i.id === course.instructorId);
  const allLessons = course.modules.flatMap(m => m.lessons);
  const recommendations = getRecommendations(course, allCourses);

  const handleEnroll = () => {
    if (enrolled) {
      unenrollCourse(course.id);
    } else {
      enrollCourse(course.id);
    }
  };

  const handleStartLearning = () => navigate(`/courses/${course.id}/learn`);

  const submitReview = () => {
    const review = {
      user: 'You',
      avatar: 'YO',
      rating: reviewForm.rating,
      comment: reviewForm.comment,
    };
    reviewsStorage.addReview(course.id, review);
    setLocalReviews(reviewsStorage.getCourse(course.id));
    setReviewModal(false);
    setReviewForm({ rating: 5, comment: '' });
  };

  const allReviews = [...localReviews, ...course.reviews];

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Info */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge difficulty={course.difficulty} />
                <span className="tag bg-white/10 text-gray-200">{course.category}</span>
                {course.price === 0 && <span className="tag bg-green-500 text-white">Free</span>}
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">{course.title}</h1>
              <p className="text-gray-300 mb-4 leading-relaxed">{course.description}</p>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <StarRating rating={course.rating} count={course.reviewCount} size="md" />
                <span className="flex items-center gap-1 text-gray-400 text-sm">
                  <HiOutlineClock /> {course.duration}
                </span>
                <span className="flex items-center gap-1 text-gray-400 text-sm">
                  <HiOutlineAcademicCap /> {course.totalLessons} lessons
                </span>
              </div>
              <p className="text-sm text-gray-400">Instructor: <span className="text-white font-medium">{course.instructor}</span></p>
              {enrolled && (
                <div className="mt-4">
                  <ProgressBar value={progressPct} max={100} color="green" />
                </div>
              )}
            </div>

            {/* CTA Card */}
            <div className="card dark:bg-gray-800 p-6 shadow-xl">
              <img src={course.thumbnail} alt={course.title} className="w-full rounded-lg mb-4 aspect-video object-cover" />
              <div className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                {course.price === 0 ? 'Free' : `$${course.price}`}
              </div>
              {enrolled ? (
                <div className="space-y-2">
                  <button onClick={handleStartLearning} className="btn-primary w-full flex items-center justify-center gap-2">
                    <HiOutlinePlay /> Continue Learning
                  </button>
                  <button onClick={handleEnroll} className="btn-secondary w-full text-sm">
                    Unenroll
                  </button>
                </div>
              ) : (
                <button onClick={handleEnroll} className="btn-primary w-full mb-2">
                  Enroll Now — Free
                </button>
              )}
              <button
                onClick={() => toggleFavorite(course.id)}
                className="w-full flex items-center justify-center gap-2 mt-2 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors"
              >
                {favorite ? <HiHeart className="text-red-500" /> : <HiOutlineHeart />}
                {favorite ? 'Saved to Favorites' : 'Add to Favorites'}
              </button>
              <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2"><HiOutlineCheck className="text-green-500" /> Full lifetime access</div>
                <div className="flex items-center gap-2"><HiOutlineCheck className="text-green-500" /> {allLessons.length} lessons included</div>
                <div className="flex items-center gap-2"><HiOutlineCheck className="text-green-500" /> Certificate of completion</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-16 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Overview */}
            {activeTab === 'Overview' && (
              <div className="space-y-6 animate-fade-in">
                <div className="card p-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">What you'll learn</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {course.outcomes.map((o, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <HiOutlineCheck className="text-green-500 mt-0.5 shrink-0 text-lg" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{o}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card p-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">About this course</h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.description}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {course.tags.map(tag => (
                      <span key={tag} className="tag bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Curriculum */}
            {activeTab === 'Curriculum' && (
              <div className="space-y-3 animate-fade-in">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Course Curriculum</h2>
                  <span className="text-sm text-gray-500">{course.modules.length} modules · {allLessons.length} lessons · {course.duration}</span>
                </div>
                {course.modules.map((mod, mi) => {
                  const isOpen = openModules[mod.id];
                  return (
                    <div key={mod.id} className="card overflow-hidden">
                      <button
                        onClick={() => setOpenModules(prev => ({ ...prev, [mod.id]: !prev[mod.id] }))}
                        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left"
                      >
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Section {mi + 1}: {mod.title}</h3>
                          <p className="text-xs text-gray-500 mt-0.5">{mod.lessons.length} lessons · {mod.duration}</p>
                        </div>
                        {isOpen ? <HiChevronUp className="text-gray-400" /> : <HiChevronDown className="text-gray-400" />}
                      </button>
                      {isOpen && (
                        <div className="border-t border-gray-100 dark:border-gray-700 animate-fade-in">
                          {mod.lessons.map(lesson => {
                            const isCompleted = progress.completedLessons.includes(lesson.id);
                            const locked = !enrolled && !lesson.free;
                            return (
                              <div key={lesson.id} className="flex items-center gap-3 px-4 py-3 border-b border-gray-50 dark:border-gray-800 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                                <div>
                                  {locked ? <HiLockClosed className="text-gray-400 text-sm" /> :
                                   isCompleted ? <HiOutlineCheck className="text-green-500 text-sm" /> :
                                   <HiOutlinePlay className="text-primary-500 text-sm" />}
                                </div>
                                <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">{lesson.title}</span>
                                <div className="flex items-center gap-2">
                                  {lesson.free && <span className="tag bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs">Free</span>}
                                  <span className="text-xs text-gray-400">{lesson.duration}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Reviews */}
            {activeTab === 'Reviews' && (
              <div className="animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Student Reviews</h2>
                  {enrolled && (
                    <button onClick={() => setReviewModal(true)} className="btn-outline text-sm">
                      Write a Review
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-6 card p-6 mb-6">
                  <div className="text-center">
                    <div className="text-5xl font-extrabold text-gray-900 dark:text-white">{course.rating}</div>
                    <StarRating rating={course.rating} showValue={false} size="lg" />
                    <p className="text-sm text-gray-500 mt-1">Course Rating</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map(r => (
                      <div key={r} className="flex items-center gap-2 mb-1">
                        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${r === 5 ? 70 : r === 4 ? 20 : 5}%` }} />
                        </div>
                        <span className="text-xs text-gray-500 w-3">{r}</span>
                        <HiStar className="text-yellow-400 text-sm" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  {allReviews.map(review => (
                    <div key={review.id} className="card p-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
                          {review.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{review.user}</h4>
                            <span className="text-xs text-gray-400">{review.date}</span>
                          </div>
                          <StarRating rating={review.rating} size="sm" showValue={false} />
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Instructor */}
            {activeTab === 'Instructor' && instructor && (
              <div className="card p-6 animate-fade-in">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-20 h-20 rounded-full ${instructor.avatarColor} text-white flex items-center justify-center text-2xl font-bold shrink-0`}>
                    {instructor.avatar}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{instructor.name}</h2>
                    <p className="text-primary-600 dark:text-primary-400 font-medium">{instructor.title}</p>
                    <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                      <span>⭐ {instructor.rating} rating</span>
                      <span>👨‍🎓 {(instructor.students / 1000).toFixed(0)}K students</span>
                      <span>📚 {instructor.courses} courses</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{instructor.bio}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {instructor.expertise.map(e => (
                    <span key={e} className="tag bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">{e}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Recommendations */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">You May Also Like</h3>
            <div className="space-y-4">
              {recommendations.map(c => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <Modal open={reviewModal} onClose={() => setReviewModal(false)} title="Write a Review">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Rating</label>
            <StarRating
              rating={reviewForm.rating}
              interactive
              onRate={r => setReviewForm(f => ({ ...f, rating: r }))}
              size="lg"
              showValue={false}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Review</label>
            <textarea
              value={reviewForm.comment}
              onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
              placeholder="Share your experience with this course..."
              rows={4}
              className="input-field resize-none"
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button onClick={() => setReviewModal(false)} className="btn-secondary">Cancel</button>
            <button onClick={submitReview} disabled={!reviewForm.comment.trim()} className="btn-primary disabled:opacity-50">
              Submit Review
            </button>
          </div>
        </div>
      </Modal>
    </main>
  );
}