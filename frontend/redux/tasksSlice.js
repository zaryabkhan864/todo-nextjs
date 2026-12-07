import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '@/lib/api';

export const fetchTasks = createAsyncThunk('tasks/fetch', () => api.getTasks());
export const addTask = createAsyncThunk('tasks/add', (task) => api.addTask(task));
export const updateTask = createAsyncThunk('tasks/update', ({ id, changes }) => api.updateTask(id, changes));
export const deleteTask = createAsyncThunk('tasks/delete', async (id) => {
  await api.deleteTask(id);
  return id;
});
export const clearCompleted = createAsyncThunk('tasks/clearCompleted', () => api.clearCompleted());

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    filter: 'all',
  },
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'ready';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // toggle right away so the checkbox feels instant, roll back if the API fails
      .addCase(updateTask.pending, (state, action) => {
        const { id, changes } = action.meta.arg;
        const task = state.items.find((t) => t._id === id);
        if (task) Object.assign(task, changes);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const i = state.items.findIndex((t) => t._id === action.payload._id);
        if (i !== -1) state.items[i] = action.payload;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload);
      })
      .addCase(clearCompleted.fulfilled, (state) => {
        state.items = state.items.filter((t) => !t.completed);
      })
      .addMatcher(
        (action) => action.type.startsWith('tasks/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.error = action.error.message;
        }
      );
  },
});

export const { setFilter } = tasksSlice.actions;

export const selectVisibleTasks = (state) => {
  const { items, filter } = state.tasks;
  if (filter === 'active') return items.filter((t) => !t.completed);
  if (filter === 'done') return items.filter((t) => t.completed);
  return items;
};

export default tasksSlice.reducer;
