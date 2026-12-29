import type { Task } from '../types';
import { getRelativeDateString } from '../utils/dateUtils';

export function createSampleTasks(): Task[] {
  const now = new Date();
  const createdEarlier = (hoursAgo: number) =>
    new Date(now.getTime() - hoursAgo * 60 * 60 * 1000).toISOString();

  return [
    {
      id: 'sample-1',
      title: 'Finish Linear Algebra problem set #6',
      subject: 'MATH 204',
      dueDate: getRelativeDateString(0),
      priority: 'high',
      status: 'pending',
      createdAt: createdEarlier(30),
    },
    {
      id: 'sample-2',
      title: 'Outline Operating Systems midterm notes',
      subject: 'CS 310',
      dueDate: getRelativeDateString(0),
      priority: 'medium',
      status: 'pending',
      createdAt: createdEarlier(26),
    },
    {
      id: 'sample-3',
      title: 'Submit Psychology lab report draft',
      subject: 'PSYC 101',
      dueDate: getRelativeDateString(2),
      priority: 'high',
      status: 'pending',
      createdAt: createdEarlier(20),
    },
    {
      id: 'sample-4',
      title: 'Read Chapter 8: Macroeconomic Policy',
      subject: 'ECON 201',
      dueDate: getRelativeDateString(4),
      priority: 'low',
      status: 'pending',
      createdAt: createdEarlier(16),
    },
    {
      id: 'sample-5',
      title: 'Review organic chemistry reaction flashcards',
      subject: 'CHEM 212',
      dueDate: getRelativeDateString(1),
      priority: 'medium',
      status: 'pending',
      createdAt: createdEarlier(12),
    },
    {
      id: 'sample-6',
      title: 'Complete History primary source response',
      subject: 'HIST 115',
      dueDate: getRelativeDateString(0),
      priority: 'medium',
      status: 'completed',
      createdAt: createdEarlier(48),
      completedAt: createdEarlier(3),
    },
    {
      id: 'sample-7',
      title: 'Push group project API documentation',
      subject: 'CS 310',
      dueDate: getRelativeDateString(-1),
      priority: 'high',
      status: 'completed',
      createdAt: createdEarlier(72),
      completedAt: createdEarlier(8),
    },
  ];
}

