import { useEffect, useMemo, useState } from 'react';
import { ConfirmDialog } from './components/ConfirmDialog';
import { EmptyState } from './components/EmptyState';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TaskList } from './components/TaskList';
import { TaskModal } from './components/TaskModal';
import { TaskToolbar } from './components/TaskToolbar';
import { TodaysFocus } from './components/TodaysFocus';
import { createSampleTasks } from './data/sampleTasks';
import type { Task, TaskFilter, TaskFormValues } from './types';
import { loadTasks, saveTasks } from './utils/storage';
import './App.css';

function generateTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const PRIORITY_RANK = {
  high: 0,
  medium: 1,
  low: 2,
} as const;

export function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = loadTasks();
    return saved !== null ? saved : createSampleTasks();
  });

  const [filter, setFilter] = useState<TaskFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [isClearAllOpen, setIsClearAllOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const announce = (message: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(message), 10);
  };

  const counts = useMemo(() => {
    let pending = 0;
    let completed = 0;
    for (const task of tasks) {
      if (task.status === 'pending') pending += 1;
      else completed += 1;
    }
    return { all: tasks.length, pending, completed };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (filter === 'pending' && task.status !== 'pending') return false;
        if (filter === 'completed' && task.status !== 'completed') return false;
        if (!normalizedQuery) return true;
        return (
          task.title.toLowerCase().includes(normalizedQuery) ||
          task.subject.toLowerCase().includes(normalizedQuery)
        );
      })
      .sort((a, b) => {
        // Pending tasks first
        if (a.status !== b.status) return a.status === 'pending' ? -1 : 1;
        // Soonest due date first
        if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
        // Higher priority first
        return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      });
  }, [tasks, filter, searchQuery]);

  const openAddModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (values: TaskFormValues, existingId?: string) => {
    const nowIso = new Date().toISOString();

    if (existingId) {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== existingId) return task;
          const completedAt =
            values.status === 'completed'
              ? task.completedAt ?? nowIso
              : undefined;
          return { ...task, ...values, completedAt };
        })
      );
      announce(`Updated task "${values.title}".`);
      return;
    }

    const newTask: Task = {
      id: generateTaskId(),
      ...values,
      createdAt: nowIso,
      completedAt: values.status === 'completed' ? nowIso : undefined,
    };

    setTasks((prev) => [newTask, ...prev]);
    announce(`Added task "${values.title}".`);
  };

  const handleToggleStatus = (id: string) => {
    const nowIso = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
        announce(
          nextStatus === 'completed'
            ? `Completed "${task.title}".`
            : `Reopened "${task.title}".`
        );
        return {
          ...task,
          status: nextStatus,
          completedAt: nextStatus === 'completed' ? nowIso : undefined,
        };
      })
    );
  };

  const handleCompleteOnly = (id: string) => {
    const nowIso = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id || task.status === 'completed') return task;
        announce(`Completed "${task.title}".`);
        return {
          ...task,
          status: 'completed',
          completedAt: nowIso,
        };
      })
    );
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    const title = taskToDelete.title;
    setTasks((prev) => prev.filter((task) => task.id !== taskToDelete.id));
    setTaskToDelete(null);
    announce(`Deleted "${title}".`);
  };

  const handleConfirmClearAll = () => {
    setTasks([]);
    setIsClearAllOpen(false);
    setFilter('all');
    setSearchQuery('');
    announce('Cleared all tasks.');
  };

  const handleLoadSampleData = () => {
    setTasks(createSampleTasks());
    setFilter('all');
    setSearchQuery('');
    announce('Loaded sample study tasks.');
  };

  const handleResetFilters = () => {
    setFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to tasks
      </a>

      <div className="app-container">
        <Header
          taskCount={tasks.length}
          onAddTask={openAddModal}
          onRequestClearAll={() => setIsClearAllOpen(true)}
          onLoadSampleData={handleLoadSampleData}
        />

        <main id="main-content" className="app-main">
          <SummaryCards tasks={tasks} />

          <div className="content-grid">
            <section className="tasks-panel" aria-labelledby="tasks-heading">
              <div className="tasks-panel-header">
                <h2 id="tasks-heading" className="section-title">
                  Study Tasks
                </h2>
                <span className="section-count">
                  {filteredTasks.length}{' '}
                  {filteredTasks.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <TaskToolbar
                filter={filter}
                onFilterChange={setFilter}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                counts={counts}
              />

              {tasks.length === 0 ? (
                <EmptyState
                  variant="no-tasks"
                  onAddTask={openAddModal}
                  onResetFilters={handleResetFilters}
                  onLoadSampleData={handleLoadSampleData}
                />
              ) : filteredTasks.length === 0 ? (
                <EmptyState
                  variant="no-matches"
                  onAddTask={openAddModal}
                  onResetFilters={handleResetFilters}
                  onLoadSampleData={handleLoadSampleData}
                />
              ) : (
                <TaskList
                  tasks={filteredTasks}
                  onToggleStatus={handleToggleStatus}
                  onEdit={openEditModal}
                  onRequestDelete={setTaskToDelete}
                />
              )}
            </section>

            <TodaysFocus tasks={tasks} onCompleteTask={handleCompleteOnly} />
          </div>
        </main>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        editingTask={editingTask}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
      />

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Delete this task?"
        description={
          taskToDelete
            ? `"${taskToDelete.title}" will be permanently removed from your study planner.`
            : ''
        }
        confirmLabel="Delete task"
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />

      <ConfirmDialog
        isOpen={isClearAllOpen}
        title="Clear all tasks?"
        description="This will remove every task in your planner. You can always add new tasks or reload sample tasks later."
        confirmLabel="Clear all"
        onConfirm={handleConfirmClearAll}
        onCancel={() => setIsClearAllOpen(false)}
      />

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </div>
  );
}

export default App;
