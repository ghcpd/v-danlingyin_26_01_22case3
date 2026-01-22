# Learning Progress Tracker

A modern React application for tracking learning progress across multiple courses. Built with React, Vite, and React Router.

## Features

### Dashboard
- **View All Courses**: Browse all available courses in a responsive grid layout
- **Progress Overview**: See completion percentage for each course at a glance
- **Visual Progress Bars**: Color-coded progress bars indicate completion status
  - Red: 0-39% complete
  - Yellow: 40-69% complete
  - Green: 70-99% complete
  - Teal: 100% complete

### Course Detail
- **Lesson List**: View all lessons within a course
- **Toggle Completion**: Click on any lesson checkbox to mark it as complete/incomplete
- **Real-time Progress**: Progress percentage updates immediately when toggling lessons
- **Visual Feedback**: Completed lessons show strikethrough text and green status badge

## Data Model

### Course Entity
| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique course identifier |
| title | string | Course name |
| totalLessons | number | Total number of lessons |

### Lesson Entity
| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique lesson identifier |
| title | string | Lesson name |
| completed | boolean | Completion status |

## Derived State Computation

The application computes progress dynamically:

```javascript
// Progress calculation formula
progress = (completedLessons / totalLessons) * 100
```

- Progress is recalculated whenever a lesson's completion status changes
- Dashboard reflects changes immediately without page refresh
- Uses React's useMemo for optimized derived state computation

## Project Structure

```
learning-progress-tracker/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CourseCard.jsx      # Course card for dashboard
│   │   ├── Header.jsx          # App header with navigation
│   │   ├── LessonItem.jsx      # Individual lesson with toggle
│   │   └── ProgressBar.jsx     # Visual progress indicator
│   ├── context/
│   │   └── LearningContext.jsx # Global state management
│   ├── data/
│   │   └── mockData.js         # Mock courses and lessons
│   ├── pages/
│   │   ├── CourseDetail.jsx    # Course detail page
│   │   └── Dashboard.jsx       # Main dashboard page
│   ├── App.jsx                 # Main app with routing
│   ├── index.css               # Global styles
│   └── main.jsx                # App entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd learning-progress-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Technology Stack

- **React 18**: UI library with hooks
- **Vite 5**: Fast build tool and dev server
- **React Router 6**: Client-side routing
- **CSS3**: Custom styling with gradients and transitions

## Constraints

- **No Persistence**: Data resets on page refresh (in-memory only)
- **No Authentication**: Open access without login
- **Mock Data Only**: Pre-defined courses and lessons

## Usage

1. **View Dashboard**: The home page shows all courses with progress
2. **Open Course**: Click any course card to view its lessons
3. **Toggle Lesson**: Click the checkbox to mark a lesson complete/incomplete
4. **View Updated Progress**: Progress bar and percentage update instantly
5. **Return to Dashboard**: Click "Back to Dashboard" to see updated course progress

## License

MIT
