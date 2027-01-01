/**
 * Server-only: the fee for a course or the bundle right now. Razorpay is the record of paid seats, so there is no
 * counter to keep in step. Every website order carries its batch in the `batch` note (see api/razorpay/order).
 */
import { getCollection, getEntry } from 'astro:content';
import { balanceAmount, batches, batchRules, bundle, earlyBirdRules, upfrontAmount } from '../config/site';
import { bundleQuote, courseQuote, openBatch, paidSeats, type Quote, type SeatOrder, type SeatPayment } from './early-bird';
import { razorpayAuth, razorpayKeys } from './razorpay';

const rules = { seats: earlyBirdRules.seats, waitDays: batchRules.waitDays, maxSize: batchRules.maxSize };
const open = (course: string) => openBatch(batches, course, batchRules.waitDays);

/** A course, or the bundle, as something a student can sign for and buy. */
export async function enrolItem(id: string): Promise<{ title: string } | null> {
  if (id === bundle.id) return bundle.onSale ? { title: bundle.title } : null;
  const c = id ? await getEntry('courses', id) : undefined;
  return c ? { title: c.data.title } : null;
}

async function listAll<T>(path: string, auth: string): Promise<T[]> {
  const from = Math.floor(Date.parse(`${earlyBirdRules.countFrom}T00:00:00+05:30`) / 1000);
  const out: T[] = [];
  for (let skip = 0; skip < 3000; skip += 100) {
    const res = await fetch(`https://api.razorpay.com/v1/${path}?from=${from}&count=100&skip=${skip}`, {
      headers: { authorization: auth }, signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Razorpay ${path} list failed (${res.status})`);
    const { items = [] } = (await res.json()) as { items?: T[] };
    out.push(...items);
    if (items.length < 100) return out;
  }
  // Never guess a seat count from half a list.
  throw new Error(`Razorpay ${path} list is too long to count seats`);
}

/** Paid seats per batch, straight from Razorpay. Throws if Razorpay can't be read. */
export async function liveSeats(): Promise<Record<string, number>> {
  const keys = razorpayKeys();
  if (!keys) throw new Error('razorpay_not_configured');
  const auth = razorpayAuth(keys);
  const [orders, payments] = await Promise.all([listAll<SeatOrder>('orders', auth), listAll<SeatPayment>('payments', auth)]);
  return paidSeats(orders, payments);
}

/** The fee to charge now. Null means the item is not for sale (unknown, or the bundle has ended). */
export async function quoteFor(id: string): Promise<Quote | null> {
  if (id === bundle.id) {
    if (!bundle.onSale) return null;
    const list = bundle.courses.map(open);
    if (list.some((b) => !b?.earlyBird)) return null;
    const entries = await Promise.all(bundle.courses.map((c) => getEntry('courses', c)));
    return bundleQuote(list, entries.map((e) => e!.data.price), bundle.price, await liveSeats(), rules);
  }
  const c = id ? await getEntry('courses', id) : undefined;
  if (!c) return null;
  const batch = open(id);
  // No batch open for this course: there are no seats to count, so Razorpay need not be read.
  return courseQuote(batch, c.data.price, batch ? await liveSeats() : {}, rules);
}

/** For the labels on the pages: every item with an early-bird seat left now, and the courses whose open batch is full. */
export async function liveOffers(): Promise<{ offers: Record<string, Quote>; full: string[] }> {
  const inBatch = (await getCollection('courses')).filter((c) => open(c.id));
  if (!inBatch.length) return { offers: {}, full: [] };
  const seats = await liveSeats();
  const out: Record<string, Quote> = {}, full: string[] = [];
  for (const c of inBatch) {
    const q = courseQuote(open(c.id), c.data.price, seats, rules);
    if (q.early) out[c.id] = q;
    if (q.full) full.push(c.id);
  }
  if (!bundle.onSale) return { offers: out, full };
  const prices = bundle.courses.map((id) => inBatch.find((c) => c.id === id)?.data.price ?? 0);
  const b = bundleQuote(bundle.courses.map(open), prices, bundle.price, seats, rules);
  if (b) out[bundle.id] = b;
  return { offers: out, full };
}

/** What the pages need to show a quote. */
export const publicQuote = (q: Quote) => ({
  fee: q.fee, regular: q.regular, part: upfrontAmount(q.fee), balance: balanceAmount(q.fee), left: q.early?.left ?? 0, total: q.early?.total ?? 0,
});
export const feeChanged = (q: Quote) => ({ error: 'fee_changed', quote: publicQuote(q) });
