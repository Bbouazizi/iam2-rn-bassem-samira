import type { Task, TaskRepository } from '@/features/tasks/taskRepository';

const tasks: Task[] = [];
let nextId = 1;

function compare(a: Task, b: Task) {
  if (a.due_at === b.due_at) return b.created_at - a.created_at;
  if (a.due_at === null) return 1;
  if (b.due_at === null) return -1;
  return a.due_at - b.due_at;
}

export const memoryTaskRepo = (): TaskRepository => ({
  all: async () => [...tasks].sort(compare),
  get: async (id) => tasks.find((t) => t.id === id) ?? null,
  add: async (t) => {
    tasks.push({ ...t, id: nextId++, created_at: Date.now() });
  },
  setStatus: async (id, status) => {
    const task = tasks.find((t) => t.id === id);
    if (task) task.status = status;
  },
  setDueAt: async (id, dueAt) => {
    const task = tasks.find((t) => t.id === id);
    if (task) task.due_at = dueAt;
  },
  remove: async (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index >= 0) tasks.splice(index, 1);
  },
});
