import React from 'react';

/**
 * LessonItem Component
 * Displays a lesson with toggle functionality for completion status
 * 
 * @param {Object} lesson - Lesson object with id, title, completed
 * @param {number} index - Lesson index for display numbering
 * @param {Function} onToggle - Callback function when lesson is toggled
 */
function LessonItem({ lesson, index, onToggle }) {
  const { id, title, completed } = lesson;

  const handleClick = () => {
    onToggle(id);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle(id);
    }
  };

  return (
    <div className="lesson-item">
      <div
        className={`lesson-checkbox ${completed ? 'completed' : ''}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        role="checkbox"
        aria-checked={completed}
        tabIndex={0}
        aria-label={`Mark ${title} as ${completed ? 'incomplete' : 'complete'}`}
      >
        {completed && <span className="checkmark">✓</span>}
      </div>
      <div className="lesson-info">
        <div className={`lesson-title ${completed ? 'completed' : ''}`}>
          {title}
        </div>
        <div className="lesson-number">Lesson {index + 1}</div>
      </div>
      <span className={`lesson-status ${completed ? 'completed' : 'pending'}`}>
        {completed ? 'Completed' : 'Pending'}
      </span>
    </div>
  );
}

export default LessonItem;
