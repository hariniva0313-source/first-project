# Coursework — Study Planner

A React app for tracking coursework: add tasks, assign a subject and priority,
set a deadline, and track completion and overall progress.

## Getting started

```bash
npm install
npm start
```

The app opens at http://localhost:3000. Sample tasks are seeded on first run;
after that, everything is saved to `localStorage` under the key
`coursework.tasks`, so your data survives a refresh.

## Screens

- **Dashboard** (`/`) — pending/completed/overdue counts and the next few
  upcoming deadlines.
- **Tasks** (`/tasks`) — the full list, with search plus subject, priority,
  and status filters.
- **Add Task** (`/add`) — form to create a task, with validation on title and
  deadline.
- **Task Details** (`/tasks/:id`) — a single task's full info, with actions
  to toggle status, edit, or delete.
- **Edit Task** (`/edit/:id`) — reuses the Add Task form, pre-filled.
- **Progress** (`/progress`) — overall completion ring, priority breakdown,
  and a per-subject completion bar.

## How it's put together

- `src/App.js` owns the task list in `useState`, persists it to
  `localStorage` in a `useEffect`, and passes data + handlers down to each
  page as props.
- `src/components/TaskCard.js` is the reusable card used on both the
  Dashboard and Tasks list — it takes `task`, `onToggle`, and an optional
  `onDelete` as props. Its "due-date stamp" changes color based on how soon
  (or overdue) the deadline is.
- `src/components/Navbar.js` handles navigation via `react-router-dom`'s
  `NavLink`, so the current screen is always highlighted.
- `src/utils.js` centralizes date math (days until due, urgency, formatting)
  so every page/component treats deadlines the same way.
- `src/data/tasks.js` holds the seed data and the `SUBJECTS`/`PRIORITIES`
  option lists used by both the filters and the form.
- Filtering (`Tasks.js`) and the progress rollups (`Progress.js`) lean on
  `filter`, `find`, `map`, and `reduce` rather than manual loops.

## Notes

- No backend — this is intentionally frontend-only, using `localStorage` for
  persistence per the project brief.
- To reset to the sample data, clear `localStorage` for this site (or run
  `localStorage.removeItem('coursework.tasks')` in the browser console).
