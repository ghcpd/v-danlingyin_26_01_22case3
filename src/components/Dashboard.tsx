import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../types';
import { calculateProgress } from '../utils/progressUtils';

interface DashboardProps {
  courses: Course[];
}

export const Dashboard: React.FC<DashboardProps> = ({ courses }) => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Learning Progress Tracker</h1>
      <h2 style={styles.subtitle}>My Courses</h2>
      
      <div style={styles.courseGrid}>
        {courses.map((course) => {
          const progress = calculateProgress(course);
          const completedLessons = course.lessons.filter(l => l.completed).length;
          
          return (
            <Link 
              key={course.id} 
              to={`/course/${course.id}`} 
              style={styles.courseCard}
            >
              <h3 style={styles.courseTitle}>{course.title}</h3>
              <div style={styles.progressInfo}>
                <div style={styles.progressText}>
                  {completedLessons} / {course.totalLessons} lessons completed
                </div>
                <div style={styles.progressBarContainer}>
                  <div 
                    style={{
                      ...styles.progressBar,
                      width: `${progress}%`,
                    }}
                  />
                </div>
                <div style={styles.progressPercentage}>{progress}%</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '30px',
    color: '#4a4a4a',
  },
  courseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  },
  courseCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '24px',
    textDecoration: 'none',
    color: 'inherit',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  courseTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#2563eb',
  },
  progressInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  progressText: {
    fontSize: '0.9rem',
    color: '#666',
  },
  progressBarContainer: {
    width: '100%',
    height: '10px',
    backgroundColor: '#e0e0e0',
    borderRadius: '5px',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#22c55e',
    transition: 'width 0.3s ease',
  },
  progressPercentage: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#22c55e',
    textAlign: 'right',
  },
};
