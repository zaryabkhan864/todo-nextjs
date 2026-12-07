'use client';

import { useDispatch, useSelector } from 'react-redux';
import { clearCompleted, setFilter } from '@/redux/tasksSlice';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Done' },
];

export default function Filters() {
  const dispatch = useDispatch();
  const { items, filter } = useSelector((state) => state.tasks);
  const left = items.filter((t) => !t.completed).length;
  const doneCount = items.length - left;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
      <span>
        {left} {left === 1 ? 'task' : 'tasks'} left
      </span>

      <div className="flex rounded-lg bg-white p-1 shadow-sm">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => dispatch(setFilter(f.key))}
            className={`rounded-md px-3 py-1 ${filter === f.key ? 'bg-brand text-white' : 'hover:text-slate-800'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => dispatch(clearCompleted())}
        disabled={doneCount === 0}
        className="hover:text-rose-600 disabled:opacity-40"
      >
        Clear completed
      </button>
    </div>
  );
}
