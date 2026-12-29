import { ClipboardList, Plus, RotateCcw, SearchX } from 'lucide-react';

interface EmptyStateProps {
  variant: 'no-tasks' | 'no-matches';
  onAddTask: () => void;
  onResetFilters: () => void;
  onLoadSampleData: () => void;
}

export function EmptyState({
  variant,
  onAddTask,
  onResetFilters,
  onLoadSampleData,
}: EmptyStateProps) {
  if (variant === 'no-matches') {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">
          <SearchX size={22} strokeWidth={1.8} />
        </div>
        <h3 className="empty-title">No matching tasks</h3>
        <p className="empty-description">
          Try a different search term or switch the status filter to see more
          items.
        </p>
        <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
          Reset filters
        </button>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        <ClipboardList size={22} strokeWidth={1.8} />
      </div>
      <h3 className="empty-title">Your study planner is empty</h3>
      <p className="empty-description">
        Add your first assignment, exam, or study session to start organizing
        your week.
      </p>
      <div className="empty-actions">
        <button type="button" className="btn btn-primary" onClick={onAddTask}>
          <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
          <span>Add your first task</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onLoadSampleData}
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>Load sample tasks</span>
        </button>
      </div>
    </div>
  );
}

