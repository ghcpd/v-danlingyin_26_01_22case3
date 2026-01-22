import React from 'react';

/**
 * ProgressBar Component
 * Displays a visual progress bar with color coding based on completion percentage
 * 
 * @param {number} percentage - Progress percentage (0-100)
 */
function ProgressBar({ percentage }) {
  // Determine color class based on progress percentage
  const getProgressClass = () => {
    if (percentage === 100) return 'complete';
    if (percentage >= 70) return 'high';
    if (percentage >= 40) return 'medium';
    return 'low';
  };

  return (
    <div className="progress-bar-container">
      <div
        className={`progress-bar ${getProgressClass()}`}
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
      />
    </div>
  );
}

export default ProgressBar;
