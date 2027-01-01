/**
 * Early-bird rules as plain functions: which batch is open, how many paid seats it has, and the fee to charge now.
 * No imports of values, so tests can load it. The live numbers come from src/lib/quote.ts.
 */
import type { Batch } from '../config/site';

export interface SeatOrder { id: string; status: string; notes?: Record<string, string> | unknown[] }
export interface SeatPayment { order_id?: string | null; status: string }
export interface Rules { seats: number; waitDays: number; maxSize: number }
/** What a buyer pays for one item right now. `early` is null when no early-bird seat is available. `full`: the batch has no seat left. */
export interface Quote { fee: number; regular: number; early: { left: number; total: number } | null; batchIds: string[]; full?: true }

const DAY = 86400000;

/** The batch of this course that is taking enrolments: its demo is ahead, or was at most `waitDays` ago (India time). */
export function openBatch(batches: Batch[], course: string, waitDays: number, now = Date.now()): Batch | undefined {
  return batches
    .filter((b) => b.course === course && b.starts && Date.parse(`${b.starts}T23:59:59+05:30`) + waitDays * DAY >= now)
    .sort((a, b) => a.starts.localeCompare(b.starts))[0];
}

/** Paid seats per batch id. An order counts once it is paid, unless every payment on it was refunded in full. */
export function paidSeats(orders: SeatOrder[], payments: SeatPayment[]): Record<string, number> {
  const kept = new Set<string>(), refunded = new Set<string>();
  for (const p of payments) {
    if (!p.order_id) continue;
    if (p.status === 'captured') kept.add(p.order_id);
    else if (p.status === 'refunded') refunded.add(p.order_id);
  }
  const seats: Record<string, number> = {};
  for (const o of orders) {
    const notes = (Array.isArray(o.notes) ? {} : o.notes ?? {}) as Record<string, string>;
    if (o.status !== 'paid' || notes.kind !== 'course' || !notes.batch) continue;
    if (refunded.has(o.id) && !kept.has(o.id)) continue;
    for (const id of notes.batch.split(',')) seats[id] = (seats[id] ?? 0) + 1;
  }
  return seats;
}

const seatsLeft = (b: Batch, seats: Record<string, number>, total: number) =>
  Math.max(0, total - (seats[b.id] ?? 0) - (b.paidOutside ?? 0));

export function courseQuote(batch: Batch | undefined, price: number, seats: Record<string, number>, rules: Rules): Quote {
  const left = batch?.earlyBird ? seatsLeft(batch, seats, rules.seats) : 0;
  const full = batch && seatsLeft(batch, seats, rules.maxSize) < 1;
  return {
    fee: left > 0 ? batch!.earlyBird! : price, regular: price,
    early: left > 0 ? { left, total: rules.seats } : null, batchIds: batch ? [batch.id] : [], ...(full ? { full } : {}),
  };
}

/** The bundle is for sale only while every course in it has an early-bird seat left; otherwise null. */
export function bundleQuote(list: (Batch | undefined)[], prices: number[], price: number, seats: Record<string, number>, rules: Rules): Quote | null {
  if (!list.length || list.some((b) => !b?.earlyBird)) return null;
  const left = Math.min(...list.map((b) => seatsLeft(b!, seats, rules.seats)));
  if (left < 1) return null;
  return { fee: price, regular: prices.reduce((a, b) => a + b, 0), early: { left, total: rules.seats }, batchIds: list.map((b) => b!.id) };
}
