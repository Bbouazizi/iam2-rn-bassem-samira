import { useMemo } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { taskRepo } from '@/db/taskRepo';
import type { TaskRepository } from './taskRepository';

export function useTaskRepository(): TaskRepository {
  const db = useSQLiteContext();
  return useMemo(() => taskRepo(db), [db]);
}
