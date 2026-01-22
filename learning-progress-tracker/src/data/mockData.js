/**
 * Mock Data for Learning Progress Tracker
 * 
 * Entities:
 * - Course: { id, title, totalLessons }
 * - Lesson: { id, title, completed }
 */

export const initialCourses = [
  {
    id: 'course-1',
    title: 'Introduction to JavaScript',
    totalLessons: 5,
  },
  {
    id: 'course-2',
    title: 'React Fundamentals',
    totalLessons: 8,
  },
  {
    id: 'course-3',
    title: 'CSS Mastery',
    totalLessons: 6,
  },
  {
    id: 'course-4',
    title: 'Node.js Backend Development',
    totalLessons: 10,
  },
];

export const initialLessons = {
  'course-1': [
    { id: 'lesson-1-1', title: 'Variables and Data Types', completed: true },
    { id: 'lesson-1-2', title: 'Functions and Scope', completed: true },
    { id: 'lesson-1-3', title: 'Arrays and Objects', completed: false },
    { id: 'lesson-1-4', title: 'DOM Manipulation', completed: false },
    { id: 'lesson-1-5', title: 'Async Programming', completed: false },
  ],
  'course-2': [
    { id: 'lesson-2-1', title: 'JSX Basics', completed: true },
    { id: 'lesson-2-2', title: 'Components and Props', completed: true },
    { id: 'lesson-2-3', title: 'State Management', completed: true },
    { id: 'lesson-2-4', title: 'useEffect Hook', completed: false },
    { id: 'lesson-2-5', title: 'Custom Hooks', completed: false },
    { id: 'lesson-2-6', title: 'Context API', completed: false },
    { id: 'lesson-2-7', title: 'React Router', completed: false },
    { id: 'lesson-2-8', title: 'Performance Optimization', completed: false },
  ],
  'course-3': [
    { id: 'lesson-3-1', title: 'Selectors and Specificity', completed: true },
    { id: 'lesson-3-2', title: 'Box Model Deep Dive', completed: true },
    { id: 'lesson-3-3', title: 'Flexbox Layout', completed: true },
    { id: 'lesson-3-4', title: 'CSS Grid', completed: true },
    { id: 'lesson-3-5', title: 'Animations and Transitions', completed: true },
    { id: 'lesson-3-6', title: 'Responsive Design', completed: true },
  ],
  'course-4': [
    { id: 'lesson-4-1', title: 'Node.js Basics', completed: false },
    { id: 'lesson-4-2', title: 'NPM and Package Management', completed: false },
    { id: 'lesson-4-3', title: 'Express.js Setup', completed: false },
    { id: 'lesson-4-4', title: 'Routing and Middleware', completed: false },
    { id: 'lesson-4-5', title: 'RESTful API Design', completed: false },
    { id: 'lesson-4-6', title: 'Database Integration', completed: false },
    { id: 'lesson-4-7', title: 'Authentication', completed: false },
    { id: 'lesson-4-8', title: 'Error Handling', completed: false },
    { id: 'lesson-4-9', title: 'Testing with Jest', completed: false },
    { id: 'lesson-4-10', title: 'Deployment', completed: false },
  ],
};
