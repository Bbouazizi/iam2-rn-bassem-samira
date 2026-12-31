export type TaskKind = 'devoir' | 'examen';
export type TaskStatus = 'todo' | 'done';

export type Task = {
  id: number;
  title: string;
  subject: string;
  kind: TaskKind;
  status: TaskStatus;
  created_at: number;
  due_at: number | null;
};

export type NewTask = Pick<Task, 'title' | 'subject' | 'kind' | 'status' | 'due_at'>;

export interface TaskRepository {
  all(): Promise<Task[]>;
  get(id: number): Promise<Task | null>;
  add(task: NewTask): Promise<void>;
  setStatus(id: number, status: TaskStatus): Promise<void>;
  setDueAt(id: number, dueAt: number): Promise<void>;
  remove(id: number): Promise<void>;
}
