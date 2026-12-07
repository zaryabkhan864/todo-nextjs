'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, updateTask } from '@/redux/tasksSlice';

const priorityStyles = {
  low: 'bg-emerald-50 text-emerald-700',
  medium: 'bg-amber-50 text-amber-700',
  high: 'bg-rose-50 text-rose-700',
};

function formatDue(date) {
  if (!date) return null;
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdue = d < today;
  return {
    text: d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }),
    overdue,
  };
}

export default function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const due = formatDue(task.dueDate);

  const toggle = () => {
    dispatch(updateTask({ id: task._id, changes: { completed: !task.completed } }));
  };

  const saveTitle = () => {
    setEditing(false);
    const value = title.trim();
    if (!value) {
      setTitle(task.title);
      return;
    }
    if (value !== task.title) {
      dispatch(updateTask({ id: task._id, changes: { title: value } }));
    }
  };

  return (
    <li className="group flex items-center gap-3 rounded-lg bg-white px-4 py-3 shadow-sm">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={toggle}
        className="h-5 w-5 cursor-pointer accent-brand"
        aria-label={`Mark "${task.title}" as done`}
      />

      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveTitle();
              if (e.key === 'Escape') {
                setTitle(task.title);
                setEditing(false);
              }
            }}
            className="w-full rounded border border-brand px-2 py-1 outline-none"
          />
        ) : (
          <p
            onDoubleClick={() => setEditing(true)}
            title="Double-click to edit"
            className={`truncate ${task.completed ? 'text-slate-400 line-through' : ''}`}
          >
            {task.title}
          </p>
        )}
        <div className="mt-1 flex items-center gap-2 text-xs">
          <span className={`rounded px-1.5 py-0.5 capitalize ${priorityStyles[task.priority] || priorityStyles.medium}`}>
            {task.priority}
          </span>
          {due && (
            <span className={due.overdue && !task.completed ? 'font-medium text-rose-600' : 'text-slate-500'}>
              {due.overdue && !task.completed ? 'Overdue · ' : 'Due '}
              {due.text}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => setEditing(true)}
        className="text-sm text-slate-400 opacity-0 hover:text-brand group-hover:opacity-100"
      >
        Edit
      </button>
      <button
        onClick={() => dispatch(deleteTask(task._id))}
        className="text-sm text-slate-400 opacity-0 hover:text-rose-600 group-hover:opacity-100"
      >
        Delete
      </button>
    </li>
  );
}
