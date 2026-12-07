'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '@/redux/tasksSlice';

export default function AddTaskForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSaving(true);
    const result = await dispatch(addTask({ title: title.trim(), priority, dueDate }));
    setSaving(false);

    if (addTask.fulfilled.match(result)) {
      setTitle('');
      setDueDate('');
      setPriority('medium');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-white p-4 shadow-sm">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you need to do?"
          maxLength={120}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
        />
        <button
          type="submit"
          disabled={saving || !title.trim()}
          className="rounded-lg bg-brand px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? 'Adding...' : 'Add'}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <label className="flex items-center gap-2">
          Priority
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="rounded-md border border-slate-200 px-2 py-1"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          Due
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-md border border-slate-200 px-2 py-1"
          />
        </label>
      </div>
    </form>
  );
}
