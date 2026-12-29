export type Priority = 'low' | 'medium' | 'high';

export type TaskStatus = 'pending' | 'completed';

export type TaskFilter = 'all' | 'pending' | 'completed';

export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string; // YYYY-MM-DD (local date)
  priority: Priority;
  status: TaskStatus;
  createdAt: string; // ISO string
  completedAt?: string; // ISO string
}

export interface TaskFormValues {
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
}

export interface TaskFormErrors {
  title?: string;
  subject?: string;
  dueDate?: string;
}

export interface FocusAction {
  id: string;
  title: string;
  description: string;
  duration: string;
  tag: string;
  taskId?: string;
}

