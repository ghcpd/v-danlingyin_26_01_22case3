import React from 'react';
import { useLearning } from '../context/LearningContext';
import CourseCard from '../components/CourseCard';

/**
 * Dashboard Page
 * Lists all courses with their completion percentages
 * Progress is dynamically recalculated when lessons are toggled
 */
function Dashboard() {
  const { coursesWithProgress } = useLearning();

  return (
    <div className="container">
      <h2 className="dashboard-title">My Courses</h2>
      {coursesWithProgress.length === 0 ? (
        <div className="empty-state">
          <h3>No courses available</h3>
          <p>Check back later for new courses!</p>
        </div>
      ) : (
        <div className="courses-grid">
          {coursesWithProgress.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
