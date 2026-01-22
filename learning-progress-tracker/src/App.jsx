import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';

/**
 * App Component
 * Main application component with routing and context provider
 */
function App() {
  return (
    <LearningProvider>
      <Router>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/course/:courseId" element={<CourseDetail />} />
            </Routes>
          </main>
        </div>
      </Router>
    </LearningProvider>
  );
}

export default App;
