import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { cancelReminder } from '@/lib/notifications';
import type { NewTask, Task, TaskKind, TaskStatus } from './taskRepository';
import { useTaskRepository } from './useTaskRepository';

export type { NewTask, Task, TaskKind, TaskStatus };

export function useTasks() {
  const repo = useTaskRepository();
  const [tasks, setTasks] = useState<Task[]>([]);

  const reload = useCallback(async () => {
    setTasks(await repo.all());
  }, [repo]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      repo.all().then((rows) => {
        if (active) setTasks(rows);
      });
      return () => {
        active = false;
      };
    }, [repo]),
  );

  async function add(task: NewTask) {
    await repo.add(task);
    await reload();
  }

  async function toggle(task: Task) {
    const status = task.status === 'done' ? 'todo' : 'done';
    await repo.setStatus(task.id, status);
    if (status === 'done') await cancelReminder(task.id);
    await reload();
  }

  async function remove(id: number) {
    await repo.remove(id);
    await cancelReminder(id);
    await reload();
  }

  return { tasks, add, toggle, remove };
}
