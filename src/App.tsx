import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { CourseDetail } from './components/CourseDetail';
import { initialCourses } from './data/mockData';
import { Course } from './types';

function App() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const handleToggleLesson = (courseId: string, lessonId: string) => {
    setCourses(prevCourses => 
      prevCourses.map(course => {
        if (course.id === courseId) {
          return {
            ...course,
            lessons: course.lessons.map(lesson => {
              if (lesson.id === lessonId) {
                return { ...lesson, completed: !lesson.completed };
              }
              return lesson;
            }),
          };
        }
        return course;
      })
    );
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard courses={courses} />} />
        <Route 
          path="/course/:courseId" 
          element={<CourseDetail courses={courses} onToggleLesson={handleToggleLesson} />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
