# Learning Progress Tracker

A small React + Vite app that tracks course and lesson progress with live, derived percentages. Mock data only—no persistence or auth.

## Getting started
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Build for production: `npm run build`
4. Preview build: `npm run preview`

Requires Node 18+.

## What it does
- Dashboard lists all courses with completion percentage (derived from lesson completion states).
- Course detail lists lessons; toggling completion updates derived percentages instantly.
- Dashboard reflects course progress immediately after each toggle.

## Project structure
- package.json — scripts and deps
- index.html — entry HTML
- src/App.jsx — UI and state
- src/main.jsx — React entry
- src/styles.css — styling
- vite.config.js — Vite config

## Notes
- No data is saved after refresh; all data is in-memory mock data.
- Progress is computed only from lesson completion states—no invented scoring.
