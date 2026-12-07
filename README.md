# todo-nextjs

Full stack task manager using Next.js, Redux Toolkit, Node.js, Express, and MongoDB.

![screenshot](docs/tasks.jpg)

## Features

- Add tasks with a priority (low / medium / high) and an optional due date
- Mark tasks as done, rename them (double-click) or delete them
- Filter by all / active / done and clear all completed tasks at once
- Overdue tasks are highlighted
- Checkbox updates are optimistic, so the UI does not wait for the server

## Tech

- **Frontend:** Next.js (App Router), Redux Toolkit (`createAsyncThunk`), Tailwind CSS
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB

## API

| Method | Route | Body |
|---|---|---|
| GET | `/api/tasks` | |
| POST | `/api/tasks/add` | `{ title, priority?, dueDate? }` |
| PUT | `/api/tasks/update/:id` | any of `{ title, completed, priority, dueDate }` |
| DELETE | `/api/tasks/delete/:id` | |
| DELETE | `/api/tasks/delete/completed` | |

## Getting started

You need Node.js 18+ and MongoDB running locally (or a MongoDB Atlas URI).

```bash
git clone https://github.com/zaryabkhan864/todo-nextjs.git
cd todo-nextjs
npm install
npm run install:all

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

npm run dev
```

The API runs on http://localhost:5000 and the app on http://localhost:3000.

## Folder structure

```
backend/
  controllers/taskControllers.js
  models/Task.js
  routes/taskRoutes.js
  server.js
frontend/
  app/            # layout, page, redux provider
  components/     # AddTaskForm, TaskItem, Filters
  redux/          # store + tasks slice
  lib/api.js      # fetch wrapper
```
