import { Calendar, Check, Pencil, RotateCcw, Trash2 } from 'lucide-react';
import type { Task } from '../types';
import { formatDueDateLabel, isOverdue, isToday } from '../utils/dateUtils';

interface TaskItemProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  onEdit: (task: Task) => void;
  onRequestDelete: (task: Task) => void;
}

const PRIORITY_LABELS = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
} as const;

export function TaskItem({
  task,
  onToggleStatus,
  onEdit,
  onRequestDelete,
}: TaskItemProps) {
  const isCompleted = task.status === 'completed';
  const overdue = !isCompleted && isOverdue(task.dueDate);
  const dueToday = !isCompleted && isToday(task.dueDate);
  const dateLabel = formatDueDateLabel(task.dueDate);

  return (
    <li className={`task-item ${isCompleted ? 'task-item--completed' : ''}`}>
      <button
        type="button"
        className={`task-checkbox ${isCompleted ? 'task-checkbox--checked' : ''}`}
        onClick={() => onToggleStatus(task.id)}
        aria-pressed={isCompleted}
        aria-label={
          isCompleted
            ? `Reopen "${task.title}"`
            : `Mark "${task.title}" as complete`
        }
      >
        {isCompleted && <Check size={13} strokeWidth={3} aria-hidden="true" />}
      </button>

      <div className="task-body">
        <div className="task-title-row">
          <h3 className="task-title">{task.title}</h3>
          <span className={`priority-badge priority-badge--${task.priority}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
        </div>

        <div className="task-meta">
          <span className="subject-badge">{task.subject}</span>

          <span
            className={`due-meta ${
              overdue ? 'due-meta--overdue' : dueToday ? 'due-meta--today' : ''
            }`}
          >
            <Calendar size={13} aria-hidden="true" />
            <span>{overdue ? `Overdue · ${dateLabel}` : dateLabel}</span>
          </span>

          <span className="status-label">
            {isCompleted ? 'Completed' : 'Pending'}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onToggleStatus(task.id)}
          aria-label={isCompleted ? `Reopen ${task.title}` : `Complete ${task.title}`}
          title={isCompleted ? 'Reopen task' : 'Mark complete'}
        >
          {isCompleted ? (
            <RotateCcw size={15} aria-hidden="true" />
          ) : (
            <Check size={15} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={() => onEdit(task)}
          aria-label={`Edit ${task.title}`}
          title="Edit task"
        >
          <Pencil size={15} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="icon-btn icon-btn--danger"
          onClick={() => onRequestDelete(task)}
          aria-label={`Delete ${task.title}`}
          title="Delete task"
        >
          <Trash2 size={15} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

