# Learning Progress Tracker

A complete learning progress tracking application built with React, TypeScript, and Vite.

## Features

### Dashboard
- Lists all available courses
- Displays completion percentage for each course
- Shows progress bars with visual indicators
- Click any course card to view details

### Course Detail Page
- Lists all lessons in a course
- Toggle lesson completion with checkboxes
- Real-time progress calculation
- Progress bar updates dynamically
- Navigate back to dashboard

## Data Models

### Course
- `id`: Unique identifier
- `title`: Course name
- `totalLessons`: Total number of lessons
- `lessons`: Array of Lesson objects

### Lesson
- `id`: Unique identifier
- `title`: Lesson name
- `completed`: Boolean completion status

## Progress Calculation

Progress percentage is calculated as:
```
(Number of completed lessons / Total lessons) × 100
```

The progress is:
- Computed dynamically whenever lesson completion changes
- Rounded to the nearest integer
- Displayed on both Dashboard and Course Detail pages
- Updated immediately when toggling lesson completion

## Technology Stack

- **React 18**: UI framework
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **No external CSS libraries**: Pure inline styles

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx       # Dashboard page component
│   │   └── CourseDetail.tsx    # Course detail page component
│   ├── data/
│   │   └── mockData.ts         # Mock course data
│   ├── utils/
│   │   └── progressUtils.ts    # Progress calculation utilities
│   ├── types.ts                # TypeScript type definitions
│   ├── App.tsx                 # Main app component with routing
│   └── main.tsx                # Application entry point
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite configuration
```

## Mock Data

The application includes 4 sample courses with varying completion states:
1. **Introduction to React** (5 lessons, 40% complete)
2. **TypeScript Fundamentals** (4 lessons, 25% complete)
3. **Web Development Best Practices** (6 lessons, 50% complete)
4. **Node.js Backend Development** (3 lessons, 0% complete)

## State Management

- Application state is managed using React's `useState` hook
- Course data and lesson completion status are stored in memory
- No persistence layer (as per requirements)
- Changes to lesson completion immediately update the UI
- Dashboard reflects changes when navigating back from course detail

## Navigation

- **Dashboard** (`/`): Main page showing all courses
- **Course Detail** (`/course/:courseId`): Individual course page with lesson list

## Constraints

- ✅ No persistence (in-memory state only)
- ✅ No authentication required
- ✅ Mock data only
- ✅ Progress calculations implemented correctly
- ✅ Dynamic state updates across pages
