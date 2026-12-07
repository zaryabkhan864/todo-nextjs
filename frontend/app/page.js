'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AddTaskForm from '@/components/AddTaskForm';
import Filters from '@/components/Filters';
import TaskItem from '@/components/TaskItem';
import { fetchTasks, selectVisibleTasks } from '@/redux/tasksSlice';

export default function Home() {
  const dispatch = useDispatch();
  const tasks = useSelector(selectVisibleTasks);
  const { status, error, items } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">My Tasks</h1>
        <p className="mt-1 text-slate-500">Double-click a task to rename it.</p>
      </header>

      <AddTaskForm />

      {error && (
        <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-700">{error}</p>
      )}

      <div className="mt-6">
        <Filters />
      </div>

      <ul className="mt-4 space-y-2">
        {status === 'loading' && <li className="py-8 text-center text-slate-400">Loading tasks...</li>}
        {status !== 'loading' && tasks.map((task) => <TaskItem key={task._id} task={task} />)}
        {status === 'ready' && tasks.length === 0 && (
          <li className="py-8 text-center text-slate-400">
            {items.length === 0 ? 'No tasks yet. Add your first one above.' : 'Nothing here.'}
          </li>
        )}
      </ul>
    </main>
  );
}
