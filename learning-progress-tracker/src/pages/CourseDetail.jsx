import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useLearning } from '../context/LearningContext';
import ProgressBar from '../components/ProgressBar';
import LessonItem from '../components/LessonItem';

/**
 * CourseDetail Page
 * Displays lessons for a specific course with toggle functionality
 * Progress is updated dynamically when lessons are toggled
 */
function CourseDetail() {
  const { courseId } = useParams();
  const {
    getCourseById,
    getCourseLessons,
    calculateCourseProgress,
    getCompletedLessonsCount,
    toggleLessonCompletion,
  } = useLearning();

  const course = getCourseById(courseId);
  const lessons = getCourseLessons(courseId);
  const progress = calculateCourseProgress(courseId);
  const completedCount = getCompletedLessonsCount(courseId);

  // Redirect to dashboard if course not found
  if (!course) {
    return <Navigate to="/" replace />;
  }

  const handleToggleLesson = (lessonId) => {
    toggleLessonCompletion(courseId, lessonId);
  };

  return (
    <div className="container">
      <div className="course-detail">
        <div className="course-header">
          <h2>{course.title}</h2>
          <div className="course-progress-info">
            <ProgressBar percentage={progress} />
            <div className="progress-percentage">{progress}%</div>
          </div>
          <div className="course-stats" style={{ marginTop: '12px' }}>
            <span>
              {completedCount} of {course.totalLessons} lessons completed
            </span>
          </div>
        </div>

        <div className="lessons-section">
          <h3>Lessons</h3>
          {lessons.length === 0 ? (
            <div className="empty-state">
              <h3>No lessons available</h3>
              <p>This course has no lessons yet.</p>
            </div>
          ) : (
            <div className="lessons-list">
              {lessons.map((lesson, index) => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  index={index}
                  onToggle={handleToggleLesson}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
