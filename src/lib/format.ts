const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...opts }).format(d);

/** "Dec 20, 2021" */
export function formatDate(date: Date): string {
  return fmt(date, { month: 'short', day: 'numeric', year: 'numeric' });
}

/** ISO date string for <time datetime> */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
