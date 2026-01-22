import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Course } from '../types';
import { calculateProgress } from '../utils/progressUtils';

interface CourseDetailProps {
  courses: Course[];
  onToggleLesson: (courseId: string, lessonId: string) => void;
}

export const CourseDetail: React.FC<CourseDetailProps> = ({ courses, onToggleLesson }) => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div style={styles.container}>
        <h1>Course not found</h1>
        <Link to="/" style={styles.backLink}>← Back to Dashboard</Link>
      </div>
    );
  }

  const progress = calculateProgress(course);
  const completedLessons = course.lessons.filter(l => l.completed).length;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>← Back to Dashboard</Link>
      
      <h1 style={styles.title}>{course.title}</h1>
      
      <div style={styles.progressCard}>
        <div style={styles.progressHeader}>
          <h2 style={styles.progressTitle}>Course Progress</h2>
          <div style={styles.progressPercentage}>{progress}%</div>
        </div>
        <div style={styles.progressBarContainer}>
          <div 
            style={{
              ...styles.progressBar,
              width: `${progress}%`,
            }}
          />
        </div>
        <div style={styles.progressText}>
          {completedLessons} of {course.totalLessons} lessons completed
        </div>
      </div>

      <div style={styles.lessonsSection}>
        <h2 style={styles.lessonsTitle}>Lessons</h2>
        <div style={styles.lessonsList}>
          {course.lessons.map((lesson, index) => (
            <div 
              key={lesson.id} 
              style={styles.lessonItem}
              onClick={() => onToggleLesson(course.id, lesson.id)}
            >
              <div style={styles.lessonContent}>
                <div style={styles.lessonNumber}>{index + 1}</div>
                <div style={styles.lessonTitle}>{lesson.title}</div>
              </div>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={lesson.completed}
                  onChange={() => {}} // Handled by onClick on parent div
                  style={styles.checkbox}
                />
                <span style={styles.checkboxText}>
                  {lesson.completed ? 'Completed' : 'Mark as complete'}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  backLink: {
    display: 'inline-block',
    marginBottom: '20px',
    color: '#2563eb',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '30px',
    color: '#1a1a1a',
  },
  progressCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '24px',
    marginBottom: '40px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  progressTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1a1a1a',
    margin: 0,
  },
  progressPercentage: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#22c55e',
  },
  progressBarContainer: {
    width: '100%',
    height: '12px',
    backgroundColor: '#e0e0e0',
    borderRadius: '6px',
    overflow: 'hidden',
    marginBottom: '12px',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#22c55e',
    transition: 'width 0.3s ease',
  },
  progressText: {
    fontSize: '0.95rem',
    color: '#666',
  },
  lessonsSection: {
    marginTop: '40px',
  },
  lessonsTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#1a1a1a',
  },
  lessonsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  lessonItem: {
    backgroundColor: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  },
  lessonContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flex: 1,
  },
  lessonNumber: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  lessonTitle: {
    fontSize: '1.1rem',
    fontWeight: '500',
    color: '#1a1a1a',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  checkboxText: {
    fontSize: '0.9rem',
    color: '#666',
  },
};
