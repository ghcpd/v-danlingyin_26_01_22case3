import React, { useMemo, useState, useCallback } from 'react';

const seedCourses = [
  {
    id: 'course-1',
    title: 'React Fundamentals',
    lessons: [
      { id: 'c1-l1', title: 'JSX and Rendering', completed: true },
      { id: 'c1-l2', title: 'State and Props', completed: true },
      { id: 'c1-l3', title: 'Lists and Keys', completed: false },
      { id: 'c1-l4', title: 'Hooks Overview', completed: false },
    ],
  },
  {
    id: 'course-2',
    title: 'Web Accessibility',
    lessons: [
      { id: 'c2-l1', title: 'Semantic HTML', completed: true },
      { id: 'c2-l2', title: 'Keyboard Navigation', completed: false },
      { id: 'c2-l3', title: 'Color Contrast', completed: false },
      { id: 'c2-l4', title: 'ARIA Basics', completed: false },
    ],
  },
  {
    id: 'course-3',
    title: 'Data Visualization',
    lessons: [
      { id: 'c3-l1', title: 'Chart Selection', completed: false },
      { id: 'c3-l2', title: 'Scales and Axes', completed: false },
      { id: 'c3-l3', title: 'Interactivity', completed: false },
    ],
  },
];

function computeProgress(course) {
  const totalLessons = course.lessons.length;
  const completedLessons = course.lessons.filter((lesson) => lesson.completed).length;
  const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
  return { completedLessons, totalLessons, percent };
}

function ProgressBar({ percent }) {
  return (
    <div className="progress-shell" aria-label={`Progress ${percent}%`} role="progressbar">
      <div className="progress-fill" style={{ width: `${percent}%` }} />
      <span className="progress-label">{percent}%</span>
    </div>
  );
}

export default function App() {
  const [courses, setCourses] = useState(seedCourses);
  const [selectedCourseId, setSelectedCourseId] = useState(seedCourses[0]?.id ?? null);

  const coursesWithProgress = useMemo(
    () =>
      courses.map((course) => ({
        ...course,
        ...computeProgress(course),
      })),
    [courses],
  );

  const selectedCourse = useMemo(
    () => coursesWithProgress.find((course) => course.id === selectedCourseId) ?? null,
    [coursesWithProgress, selectedCourseId],
  );

  const toggleLesson = useCallback((courseId, lessonId) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        return {
          ...course,
          lessons: course.lessons.map((lesson) =>
            lesson.id === lessonId ? { ...lesson, completed: !lesson.completed } : lesson,
          ),
        };
      }),
    );
  }, []);

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Learning Progress Tracker</p>
          <h1 className="title">Stay on top of every course</h1>
          <p className="lede">
            Track per-lesson completion, see live percentages, and keep the dashboard in sync with a
            single click.
          </p>
        </div>
      </header>

      <main className="layout">
        <section className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Dashboard</p>
              <h2>Courses</h2>
            </div>
            <span className="pill">{coursesWithProgress.length} total</span>
          </div>
          <div className="course-list">
            {coursesWithProgress.map((course) => (
              <button
                key={course.id}
                className={`course-card ${selectedCourseId === course.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCourseId(course.id)}
              >
                <div className="course-card__head">
                  <h3>{course.title}</h3>
                  <span className="stat">{course.completedLessons}/{course.totalLessons} lessons</span>
                </div>
                <ProgressBar percent={course.percent} />
              </button>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Course detail</p>
              <h2>{selectedCourse?.title ?? 'Select a course'}</h2>
            </div>
            {selectedCourse && <span className="pill">{selectedCourse.percent}% complete</span>}
          </div>

          {selectedCourse ? (
            <div className="lesson-list">
              {selectedCourse.lessons.map((lesson) => (
                <label key={lesson.id} className="lesson-row">
                  <input
                    type="checkbox"
                    checked={lesson.completed}
                    onChange={() => toggleLesson(selectedCourse.id, lesson.id)}
                  />
                  <div className="lesson-meta">
                    <span className="lesson-title">{lesson.title}</span>
                    <span className={`chip ${lesson.completed ? 'chip--done' : 'chip--todo'}`}>
                      {lesson.completed ? 'Done' : 'Todo'}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          ) : (
            <p className="empty-state">Choose a course to manage its lessons.</p>
          )}
        </section>
      </main>
    </div>
  );
}
