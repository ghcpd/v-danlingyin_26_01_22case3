import { Course } from '../types';

/**
 * Calculate completion percentage for a course
 * Returns a number between 0 and 100
 */
export function calculateProgress(course: Course): number {
  if (course.totalLessons === 0) {
    return 0;
  }
  
  const completedLessons = course.lessons.filter(lesson => lesson.completed).length;
  return Math.round((completedLessons / course.totalLessons) * 100);
}
