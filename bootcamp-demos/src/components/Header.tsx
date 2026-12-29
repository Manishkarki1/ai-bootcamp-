import { BookOpen, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { formatHeaderDate } from '../utils/dateUtils';

interface HeaderProps {
  taskCount: number;
  onAddTask: () => void;
  onRequestClearAll: () => void;
  onLoadSampleData: () => void;
}

export function Header({
  taskCount,
  onAddTask,
  onRequestClearAll,
  onLoadSampleData,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="brand-group">
        <div className="brand-mark" aria-hidden="true">
          <BookOpen size={19} strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="brand-title">StudyFlow</h1>
          <p className="brand-subtitle">{formatHeaderDate()}</p>
        </div>
      </div>

      <div className="header-actions">
        {taskCount > 0 ? (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onRequestClearAll}
          >
            <Trash2 size={15} aria-hidden="true" />
            <span>Clear all</span>
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onLoadSampleData}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Load sample tasks</span>
          </button>
        )}

        <button type="button" className="btn btn-primary" onClick={onAddTask}>
          <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
          <span>Add task</span>
        </button>
      </div>
    </header>
  );
}

