import { Check, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FocusAction, Task } from '../types';
import { isOverdue, isToday } from '../utils/dateUtils';

interface TodaysFocusProps {
  tasks: Task[];
  onCompleteTask: (id: string) => void;
}

export function TodaysFocus({ tasks, onCompleteTask }: TodaysFocusProps) {
  const [doneIds, setDoneIds] = useState<string[]>([]);

  const actions = useMemo<FocusAction[]>(() => {
    const pending = tasks.filter((t) => t.status === 'pending');
    const suggestions: FocusAction[] = [];

    const urgent = pending
      .filter((t) => isOverdue(t.dueDate) || isToday(t.dueDate))
      .sort((a, b) => {
        const weight = { high: 0, medium: 1, low: 2 };
        return weight[a.priority] - weight[b.priority];
      });

    if (urgent[0]) {
      suggestions.push({
        id: `focus-task-${urgent[0].id}`,
        title: `Tackle: ${urgent[0].title}`,
        description: `${urgent[0].subject} · ${
          isOverdue(urgent[0].dueDate) ? 'Overdue' : 'Due today'
        }`,
        duration: urgent[0].priority === 'high' ? '45 min' : '30 min',
        tag: 'Priority',
        taskId: urgent[0].id,
      });
    } else {
      suggestions.push({
        id: 'focus-plan-tomorrow',
        title: 'Preview tomorrow’s schedule',
        description: 'Check upcoming deadlines and pick your top task.',
        duration: '10 min',
        tag: 'Planning',
      });
    }

    const secondTask = urgent[1] ?? pending.find((t) => t.id !== urgent[0]?.id);
    if (secondTask) {
      suggestions.push({
        id: `focus-task-${secondTask.id}`,
        title: `Make progress on ${secondTask.subject}`,
        description: secondTask.title,
        duration: '25 min',
        tag: 'Deep work',
        taskId: secondTask.id,
      });
    } else {
      suggestions.push({
        id: 'focus-active-recall',
        title: 'Run an active recall sprint',
        description: 'Quiz yourself on key concepts from your latest lecture.',
        duration: '25 min',
        tag: 'Review',
      });
    }

    suggestions.push({
      id: 'focus-reset',
      title: 'Close the loop on class notes',
      description: 'Summarize today’s takeaways in 3 bullet points.',
      duration: '15 min',
      tag: 'Wrap-up',
    });

    return suggestions.slice(0, 3);
  }, [tasks]);

  const toggleAction = (action: FocusAction) => {
    setDoneIds((prev) =>
      prev.includes(action.id)
        ? prev.filter((id) => id !== action.id)
        : [...prev, action.id]
    );
  };

  return (
    <aside className="focus-panel" aria-labelledby="todays-focus-heading">
      <div className="focus-header">
        <div className="focus-heading-row">
          <Sparkles size={16} className="focus-accent-icon" aria-hidden="true" />
          <h2 id="todays-focus-heading" className="focus-title">
            Today&apos;s focus
          </h2>
        </div>
        <p className="focus-subtitle">Three small steps to build momentum.</p>
      </div>

      <ul className="focus-list">
        {actions.map((action) => {
          const isChecked = doneIds.includes(action.id);
          return (
            <li
              key={action.id}
              className={`focus-item ${isChecked ? 'focus-item--done' : ''}`}
            >
              <button
                type="button"
                className="focus-check"
                onClick={() => toggleAction(action)}
                aria-pressed={isChecked}
                aria-label={`${
                  isChecked ? 'Unmark' : 'Mark'
                } suggested action "${action.title}" as done`}
              >
                {isChecked && <Check size={12} strokeWidth={3} aria-hidden="true" />}
              </button>

              <div className="focus-content">
                <p className="focus-item-title">{action.title}</p>
                <p className="focus-item-desc">{action.description}</p>
                <div className="focus-item-meta">
                  <span className="focus-pill">{action.tag}</span>
                  <span className="focus-duration">{action.duration}</span>
                  {action.taskId && (
                    <button
                      type="button"
                      className="focus-complete-link"
                      onClick={() => onCompleteTask(action.taskId!)}
                    >
                      Mark task done
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

