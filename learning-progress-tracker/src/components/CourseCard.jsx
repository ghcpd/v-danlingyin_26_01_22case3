import React from 'react';
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';

/**
 * CourseCard Component
 * Displays a course card with title, lesson count, and progress
 * 
 * @param {Object} course - Course object with id, title, totalLessons, progress, completedLessons
 */
function CourseCard({ course }) {
  const { id, title, totalLessons, progress, completedLessons } = course;

  return (
    <Link to={`/course/${id}`}>
      <div className="course-card">
        <h3>{title}</h3>
        <div className="course-stats">
          <span>
            {completedLessons} / {totalLessons} lessons completed
          </span>
        </div>
        <ProgressBar percentage={progress} />
        <div className="progress-percentage">{progress}%</div>
      </div>
    </Link>
  );
}

export default CourseCard;
