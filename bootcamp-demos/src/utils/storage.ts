import type { Priority, Task, TaskStatus } from '../types';
import { isValidDateString } from './dateUtils';

const STORAGE_KEY = 'studyflow.tasks.v1';

const VALID_PRIORITIES = new Set<Priority>(['low', 'medium', 'high']);
const VALID_STATUSES = new Set<TaskStatus>(['pending', 'completed']);

function isValidTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    candidate.id.trim().length > 0 &&
    typeof candidate.title === 'string' &&
    candidate.title.trim().length > 0 &&
    typeof candidate.subject === 'string' &&
    candidate.subject.trim().length > 0 &&
    typeof candidate.dueDate === 'string' &&
    isValidDateString(candidate.dueDate) &&
    typeof candidate.priority === 'string' &&
    VALID_PRIORITIES.has(candidate.priority as Priority) &&
    typeof candidate.status === 'string' &&
    VALID_STATUSES.has(candidate.status as TaskStatus) &&
    typeof candidate.createdAt === 'string' &&
    (candidate.completedAt === undefined || typeof candidate.completedAt === 'string')
  );
}

/**
 * Loads tasks from localStorage.
 * Returns `null` if no entry exists yet (so caller can seed sample tasks).
 * Returns an array (possibly empty) once the user has interacted or cleared tasks.
 */
export function loadTasks(): Task[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    return parsed.filter(isValidTask);
  } catch {
    return null;
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

