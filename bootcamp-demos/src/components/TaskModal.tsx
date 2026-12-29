import { X } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import type { Priority, Task, TaskFormErrors, TaskFormValues, TaskStatus } from '../types';
import { getTodayDateString, isValidDateString } from '../utils/dateUtils';

interface TaskModalProps {
  isOpen: boolean;
  editingTask: Task | null;
  onClose: () => void;
  onSave: (values: TaskFormValues, existingId?: string) => void;
}

const DEFAULT_VALUES = (): TaskFormValues => ({
  title: '',
  subject: '',
  dueDate: getTodayDateString(),
  priority: 'medium',
  status: 'pending',
});

export function TaskModal({
  isOpen,
  editingTask,
  onClose,
  onSave,
}: TaskModalProps) {
  if (!isOpen) return null;

  return (
    <TaskModalContent
      key={editingTask?.id ?? 'new'}
      editingTask={editingTask}
      onClose={onClose}
      onSave={onSave}
    />
  );
}

function TaskModalContent({
  editingTask,
  onClose,
  onSave,
}: Omit<TaskModalProps, 'isOpen'>) {
  const [values, setValues] = useState<TaskFormValues>(() =>
    editingTask
      ? {
          title: editingTask.title,
          subject: editingTask.subject,
          dueDate: editingTask.dueDate,
          priority: editingTask.priority,
          status: editingTask.status,
        }
      : DEFAULT_VALUES()
  );
  const [errors, setErrors] = useState<TaskFormErrors>({});
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const validate = (formValues: TaskFormValues): TaskFormErrors => {
    const nextErrors: TaskFormErrors = {};
    const trimmedTitle = formValues.title.trim();
    const trimmedSubject = formValues.subject.trim();
    const trimmedDate = formValues.dueDate.trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a task title.';
    } else if (trimmedTitle.length < 2) {
      nextErrors.title = 'Title must be at least 2 characters.';
    }

    if (!trimmedSubject) {
      nextErrors.subject = 'Please enter a subject or course code.';
    }

    if (!trimmedDate) {
      nextErrors.dueDate = 'Please select a due date.';
    } else if (!isValidDateString(trimmedDate)) {
      nextErrors.dueDate = 'Enter a valid date (YYYY-MM-DD).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave(
      {
        title: values.title.trim(),
        subject: values.subject.trim(),
        dueDate: values.dueDate.trim(),
        priority: values.priority,
        status: values.status,
      },
      editingTask?.id
    );
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
      >
        <div className="modal-header">
          <h2 id="task-modal-title" className="modal-title">
            {editingTask ? 'Edit task' : 'Add study task'}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="modal-form">
          <div className="form-field">
            <label htmlFor="task-title" className="form-label">
              Title <span className="required-mark">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="task-title"
              type="text"
              className={`form-input ${errors.title ? 'form-input--error' : ''}`}
              placeholder="e.g., Prepare Calculus quiz review sheet"
              value={values.title}
              maxLength={120}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'task-title-error' : undefined}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, title: e.target.value }));
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
            />
            {errors.title && (
              <p id="task-title-error" className="field-error" role="alert">
                {errors.title}
              </p>
            )}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-subject" className="form-label">
                Subject <span className="required-mark">*</span>
              </label>
              <input
                id="task-subject"
                type="text"
                className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                placeholder="e.g., CS 310"
                value={values.subject}
                maxLength={50}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'task-subject-error' : undefined}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, subject: e.target.value }));
                  if (errors.subject)
                    setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
              />
              {errors.subject && (
                <p id="task-subject-error" className="field-error" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="task-due-date" className="form-label">
                Due date <span className="required-mark">*</span>
              </label>
              <input
                id="task-due-date"
                type="date"
                className={`form-input ${errors.dueDate ? 'form-input--error' : ''}`}
                value={values.dueDate}
                aria-invalid={Boolean(errors.dueDate)}
                aria-describedby={errors.dueDate ? 'task-date-error' : undefined}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, dueDate: e.target.value }));
                  if (errors.dueDate)
                    setErrors((prev) => ({ ...prev, dueDate: undefined }));
                }}
              />
              {errors.dueDate && (
                <p id="task-date-error" className="field-error" role="alert">
                  {errors.dueDate}
                </p>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-priority" className="form-label">
                Priority
              </label>
              <select
                id="task-priority"
                className="form-input"
                value={values.priority}
                onChange={(e) =>
                  setValues((prev) => ({
                    ...prev,
                    priority: e.target.value as Priority,
                  }))
                }
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="task-status" className="form-label">
                Status
              </label>
              <select
                id="task-status"
                className="form-input"
                value={values.status}
                onChange={(e) =>
                  setValues((prev) => ({
                    ...prev,
                    status: e.target.value as TaskStatus,
                  }))
                }
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

