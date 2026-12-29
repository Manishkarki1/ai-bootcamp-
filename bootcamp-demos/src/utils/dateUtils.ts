const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Returns today's local date as YYYY-MM-DD. */
export function getTodayDateString(): string {
  const now = new Date();
  return formatDateToInput(now);
}

/** Formats a Date instance into local YYYY-MM-DD. */
export function formatDateToInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Returns a local YYYY-MM-DD date offset by `days` from today. */
export function getRelativeDateString(days: number): string {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return formatDateToInput(date);
}

/** Parses a YYYY-MM-DD string into a local Date at midnight, or null if invalid. */
export function parseLocalDate(dateStr: string): Date | null {
  if (!ISO_DATE_RE.test(dateStr)) return null;
  const [year, month, day] = dateStr.split('-').map(Number);
  if (year < 1900 || year > 2100) return null;

  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  date.setHours(0, 0, 0, 0);
  return date;
}

export function isValidDateString(dateStr: string): boolean {
  return parseLocalDate(dateStr.trim()) !== null;
}

function getTodayMidnight(): Date {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

export function getDaysFromToday(dateStr: string): number | null {
  const target = parseLocalDate(dateStr);
  if (!target) return null;
  const diffMs = target.getTime() - getTodayMidnight().getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function isToday(dateStr: string): boolean {
  return getDaysFromToday(dateStr) === 0;
}

export function isOverdue(dateStr: string): boolean {
  const diff = getDaysFromToday(dateStr);
  return diff !== null && diff < 0;
}

export function isUpcomingWithinDays(dateStr: string, days = 7): boolean {
  const diff = getDaysFromToday(dateStr);
  return diff !== null && diff >= 0 && diff <= days;
}

/** Returns true if an ISO timestamp falls within the current week (Mon–Sun). */
export function isWithinCurrentWeek(isoTimestamp?: string): boolean {
  if (!isoTimestamp) return false;
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return false;

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  // Monday as start of week
  const dayOfWeek = now.getDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() + diffToMonday);
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7);

  return date >= startOfWeek && date < endOfWeek;
}

/** Friendly display label for a task due date. */
export function formatDueDateLabel(dateStr: string): string {
  const date = parseLocalDate(dateStr);
  if (!date) return 'Invalid date';

  const diff = getDaysFromToday(dateStr);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';

  const currentYear = new Date().getFullYear();
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(date.getFullYear() !== currentYear ? { year: 'numeric' } : {}),
  });
}

/** Formatted header date like "Sunday, Dec 27". */
export function formatHeaderDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

