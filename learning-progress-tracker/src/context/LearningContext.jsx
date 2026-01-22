import React, { createContext, useContext, useState, useMemo } from 'react';
import { initialCourses, initialLessons } from '../data/mockData';

const LearningContext = createContext();

/**
 * LearningProvider - Provides course and lesson state management
 * Handles derived state computation for progress calculations
 */
export function LearningProvider({ children }) {
  const [courses] = useState(initialCourses);
  const [lessons, setLessons] = useState(initialLessons);

  /**
   * Toggle lesson completion status
   * @param {string} courseId - The course ID
   * @param {string} lessonId - The lesson ID to toggle
   */
  const toggleLessonCompletion = (courseId, lessonId) => {
    setLessons((prevLessons) => ({
      ...prevLessons,
      [courseId]: prevLessons[courseId].map((lesson) =>
        lesson.id === lessonId
          ? { ...lesson, completed: !lesson.completed }
          : lesson
      ),
    }));
  };

  /**
   * Calculate completion percentage for a course
   * @param {string} courseId - The course ID
   * @returns {number} Percentage of completed lessons (0-100)
   */
  const calculateCourseProgress = (courseId) => {
    const courseLessons = lessons[courseId];
    if (!courseLessons || courseLessons.length === 0) {
      return 0;
    }
    const completedCount = courseLessons.filter((l) => l.completed).length;
    const percentage = (completedCount / courseLessons.length) * 100;
    return Math.round(percentage);
  };

  /**
   * Get completed lessons count for a course
   * @param {string} courseId - The course ID
   * @returns {number} Number of completed lessons
   */
  const getCompletedLessonsCount = (courseId) => {
    const courseLessons = lessons[courseId];
    if (!courseLessons) return 0;
    return courseLessons.filter((l) => l.completed).length;
  };

  /**
   * Get lessons for a specific course
   * @param {string} courseId - The course ID
   * @returns {Array} Array of lessons for the course
   */
  const getCourseLessons = (courseId) => {
    return lessons[courseId] || [];
  };

  /**
   * Get course by ID
   * @param {string} courseId - The course ID
   * @returns {Object|undefined} Course object or undefined
   */
  const getCourseById = (courseId) => {
    return courses.find((c) => c.id === courseId);
  };

  // Memoize courses with computed progress for dashboard
  const coursesWithProgress = useMemo(() => {
    return courses.map((course) => ({
      ...course,
      progress: calculateCourseProgress(course.id),
      completedLessons: getCompletedLessonsCount(course.id),
    }));
  }, [courses, lessons]);

  const value = {
    courses,
    coursesWithProgress,
    lessons,
    toggleLessonCompletion,
    calculateCourseProgress,
    getCompletedLessonsCount,
    getCourseLessons,
    getCourseById,
  };

  return (
    <LearningContext.Provider value={value}>
      {children}
    </LearningContext.Provider>
  );
}

/**
 * Custom hook to use the Learning context
 * @returns {Object} Learning context value
 */
export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error('useLearning must be used within a LearningProvider');
  }
  return context;
}
