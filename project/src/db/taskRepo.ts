import type { SQLiteDatabase } from 'expo-sqlite';
import type { Task, TaskRepository } from '@/features/tasks/taskRepository';

export const taskRepo = (db: SQLiteDatabase): TaskRepository => ({
  all: () => db.getAllAsync<Task>('SELECT * FROM tasks ORDER BY due_at IS NULL, due_at, created_at DESC'),
  get: (id) => db.getFirstAsync<Task>('SELECT * FROM tasks WHERE id = ?', id),
  add: async (t) => {
    await db.runAsync(
      'INSERT INTO tasks (title, subject, kind, status, due_at, created_at) VALUES (?, ?, ?, ?, ?, ?)',
      t.title,
      t.subject,
      t.kind,
      t.status,
      t.due_at,
      Date.now(),
    );
  },
  setStatus: async (id, status) => {
    await db.runAsync('UPDATE tasks SET status = ? WHERE id = ?', status, id);
  },
  setDueAt: async (id, dueAt) => {
    await db.runAsync('UPDATE tasks SET due_at = ? WHERE id = ?', dueAt, id);
  },
  remove: async (id) => {
    await db.runAsync('DELETE FROM tasks WHERE id = ?', id);
  },
});
