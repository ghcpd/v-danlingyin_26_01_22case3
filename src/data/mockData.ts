import { Course } from '../types';

export const initialCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to React',
    totalLessons: 5,
    lessons: [
      { id: '1-1', title: 'What is React?', completed: true },
      { id: '1-2', title: 'Setting up React', completed: true },
      { id: '1-3', title: 'JSX Basics', completed: false },
      { id: '1-4', title: 'Components', completed: false },
      { id: '1-5', title: 'Props and State', completed: false },
    ],
  },
  {
    id: '2',
    title: 'TypeScript Fundamentals',
    totalLessons: 4,
    lessons: [
      { id: '2-1', title: 'TypeScript Basics', completed: true },
      { id: '2-2', title: 'Types and Interfaces', completed: false },
      { id: '2-3', title: 'Generics', completed: false },
      { id: '2-4', title: 'Advanced Types', completed: false },
    ],
  },
  {
    id: '3',
    title: 'Web Development Best Practices',
    totalLessons: 6,
    lessons: [
      { id: '3-1', title: 'HTML Semantics', completed: true },
      { id: '3-2', title: 'CSS Architecture', completed: true },
      { id: '3-3', title: 'Responsive Design', completed: true },
      { id: '3-4', title: 'Accessibility', completed: false },
      { id: '3-5', title: 'Performance Optimization', completed: false },
      { id: '3-6', title: 'Security Best Practices', completed: false },
    ],
  },
  {
    id: '4',
    title: 'Node.js Backend Development',
    totalLessons: 3,
    lessons: [
      { id: '4-1', title: 'Node.js Introduction', completed: false },
      { id: '4-2', title: 'Express Framework', completed: false },
      { id: '4-3', title: 'REST APIs', completed: false },
    ],
  },
];
