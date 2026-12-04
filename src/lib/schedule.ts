/** Demo and regular-session timings: batch lookups and India-time date helpers. */
import { batches } from '../config/site';

const IST = 5.5 * 3600_000;
export type Batch = (typeof batches)[number];

export const batchKey = (b: Batch) => `${b.course}@${b.starts}`;
export const batchByKey = (k?: string) => batches.find((b) => batchKey(b) === k);

/** Last class day of a batch (start + weeks), or undefined when weeks is not set. */
export const batchEnds = (b: Batch) => (b.weeks ? new Date(Date.parse(`${b.starts}T00:00:00+05:30`) + b.weeks * 7 * 86400_000) : undefined);

/** Batches still worth assigning students to: not started yet, or still running. */
export const activeBatches = (now = Date.now()) =>
  batches.filter((b) => { const end = batchEnds(b); return end ? end.getTime() >= now : Date.parse(`${b.starts}T23:59:59+05:30`) >= now - 90 * 86400_000; });

/** "YYYY-MM-DDTHH:mm" in India time -> epoch ms (NaN if invalid). */
export const parseIst = (s: string) => (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s.trim()) ? Date.parse(`${s.trim()}:00+05:30`) : NaN);
/** epoch ms -> "YYYY-MM-DDTHH:mm" in India time, for <input type="datetime-local">. */
export const toIstInput = (t?: number) => (t ? new Date(t + IST).toISOString().slice(0, 16) : '');
/** YYYY-MM-DD in India time. */
export const istDate = (t = Date.now()) => new Date(t + IST).toISOString().slice(0, 10);
export const fmtIst = (t: number, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) =>
  new Date(t).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', ...opts });

/** 24-hour "19:00" -> "7:00 PM". */
export const ampm = (hhmm?: string) => {
  if (!hhmm) return '';
  const [h, m] = hhmm.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

/** Regular sessions on a given India date (YYYY-MM-DD). */
export function sessionsOn(day: string) {
  const t = Date.parse(`${day}T12:00:00+05:30`);
  const weekday = new Date(`${day}T12:00:00Z`).getUTCDay();
  return batches.filter((b) => {
    if (!b.days?.includes(weekday)) return false;
    if (t < Date.parse(`${b.starts}T00:00:00+05:30`)) return false;
    const end = batchEnds(b);
    return !end || t <= end.getTime();
  });
}
