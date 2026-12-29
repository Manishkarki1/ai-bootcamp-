import { Search, X } from 'lucide-react';
import type { TaskFilter } from '../types';

interface TaskToolbarProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  counts: {
    all: number;
    pending: number;
    completed: number;
  };
}

const FILTER_OPTIONS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

export function TaskToolbar({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  counts,
}: TaskToolbarProps) {
  return (
    <div className="task-toolbar">
      <div className="filter-tabs" role="tablist" aria-label="Filter tasks by status">
        {FILTER_OPTIONS.map((option) => {
          const isActive = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
              onClick={() => onFilterChange(option.value)}
            >
              <span>{option.label}</span>
              <span className="filter-count">{counts[option.value]}</span>
            </button>
          );
        })}
      </div>

      <div className="search-field">
        <Search size={16} className="search-icon" aria-hidden="true" />
        <label htmlFor="task-search" className="sr-only">
          Search tasks by title or subject
        </label>
        <input
          id="task-search"
          type="search"
          className="search-input"
          placeholder="Search by title or subject..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <X size={14} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

