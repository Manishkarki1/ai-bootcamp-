import { CalendarClock, CheckCircle2, Clock } from 'lucide-react';
import type { Task } from '../types';
import {
  isOverdue,
  isToday,
  isUpcomingWithinDays,
  isWithinCurrentWeek,
} from '../utils/dateUtils';

interface SummaryCardsProps {
  tasks: Task[];
}

export function SummaryCards({ tasks }: SummaryCardsProps) {
  const tasksToday = tasks.filter(
    (task) => task.status === 'pending' && isToday(task.dueDate)
  ).length;

  const overdueCount = tasks.filter(
    (task) => task.status === 'pending' && isOverdue(task.dueDate)
  ).length;

  const upcomingDeadlines = tasks.filter(
    (task) => task.status === 'pending' && isUpcomingWithinDays(task.dueDate, 7)
  ).length;

  const completedThisWeek = tasks.filter(
    (task) => task.status === 'completed' && isWithinCurrentWeek(task.completedAt)
  ).length;

  const cards = [
    {
      label: 'Tasks Today',
      value: tasksToday,
      detail:
        overdueCount > 0
          ? `${overdueCount} overdue to catch up`
          : tasksToday === 0
            ? 'All caught up for today'
            : 'Pending items due today',
      icon: Clock,
      tone: 'teal',
    },
    {
      label: 'Upcoming Deadlines',
      value: upcomingDeadlines,
      detail: 'Due within the next 7 days',
      icon: CalendarClock,
      tone: 'navy',
    },
    {
      label: 'Completed This Week',
      value: completedThisWeek,
      detail: 'Finished since Monday',
      icon: CheckCircle2,
      tone: 'muted',
    },
  ] as const;

  return (
    <section className="summary-grid" aria-label="Study summary">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.label} className="summary-card">
            <div className="summary-card-top">
              <span className="summary-label">{card.label}</span>
              <span className={`summary-icon summary-icon--${card.tone}`} aria-hidden="true">
                <Icon size={17} strokeWidth={2} />
              </span>
            </div>
            <p className="summary-value">{card.value}</p>
            <p className="summary-detail">{card.detail}</p>
          </article>
        );
      })}
    </section>
  );
}

