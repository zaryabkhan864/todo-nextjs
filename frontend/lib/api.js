const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Request failed');
  }
  return json.data;
}

export const api = {
  getTasks: () => request('/tasks'),
  addTask: (task) => request('/tasks/add', { method: 'POST', body: JSON.stringify(task) }),
  updateTask: (id, changes) => request(`/tasks/update/${id}`, { method: 'PUT', body: JSON.stringify(changes) }),
  deleteTask: (id) => request(`/tasks/delete/${id}`, { method: 'DELETE' }),
  clearCompleted: () => request('/tasks/delete/completed', { method: 'DELETE' }),
};
