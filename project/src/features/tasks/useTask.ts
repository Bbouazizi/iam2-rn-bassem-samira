import { useEffect, useState } from 'react';
import { cancelReminder, hasReminder, reminderDate, scheduleReminder } from '@/lib/notifications';
import type { Task } from './taskRepository';
import { useTaskRepository } from './useTaskRepository';

const failures = {
  denied: 'Autorisez les notifications dans les réglages du téléphone.',
  past: 'La veille à 18 h est déjà passée.',
  unsupported: 'Les rappels fonctionnent uniquement sur le téléphone.',
};

export function useTask(id: number) {
  const repo = useTaskRepository();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [reminder, setReminder] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([repo.get(id), hasReminder(id)]).then(([row, scheduled]) => {
      if (!active) return;
      setTask(row);
      setReminder(scheduled);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [repo, id]);

  async function schedule(current: Task, dueAt: number) {
    const label = current.kind === 'examen' ? 'Examen' : 'Devoir';
    const result = await scheduleReminder(id, dueAt, `${label} demain : ${current.subject}`, current.title);
    if (result !== 'scheduled') await cancelReminder(id);
    setReminder(result === 'scheduled');
    setMessage(result === 'scheduled' ? '' : failures[result]);
  }

  async function setDueAt(dueAt: number) {
    if (!task) return;
    await repo.setDueAt(id, dueAt);
    setTask({ ...task, due_at: dueAt });
    setMessage('');
    if (reminder) await schedule(task, dueAt);
  }

  async function toggleReminder() {
    if (!task || task.due_at === null) return;
    if (reminder) {
      await cancelReminder(id);
      setReminder(false);
    } else {
      await schedule(task, task.due_at);
    }
  }

  const reminderAt = task?.due_at ? reminderDate(task.due_at).getTime() : null;
  return { task, loading, reminder, reminderAt, message, setDueAt, toggleReminder };
}
