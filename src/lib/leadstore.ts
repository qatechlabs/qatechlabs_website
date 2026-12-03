/**
 * Lead tracker for WhatsApp enquiries, stored in Upstash Redis (free tier is plenty).
 * Add Upstash Redis to the Vercel project from the Marketplace (Storage tab); it sets
 * KV_REST_API_URL and KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN) automatically.
 */
import { Redis } from '@upstash/redis';

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;

let client: Redis | null | undefined;
export function redis() {
  if (client !== undefined) return client;
  const url = env('KV_REST_API_URL') || env('UPSTASH_REDIS_REST_URL');
  const token = env('KV_REST_API_TOKEN') || env('UPSTASH_REDIS_REST_TOKEN');
  client = url && token ? new Redis({ url, token }) : null;
  return client;
}

export const STATUSES = {
  new: 'New',
  qualifying: 'Answering questions',
  looking_for_demo: 'Looking for demo',
  demo_scheduled: 'Demo scheduled',
  demo_done: 'Demo done',
  enrolled_partial: 'Enrolled (part paid)',
  enrolled_full: 'Enrolled (fully paid)',
  not_interested: 'Not interested',
} as const;
export type LeadStatus = keyof typeof STATUSES;
export const isStatus = (s: unknown): s is LeadStatus => typeof s === 'string' && s in STATUSES;

/** Statuses only Karthik or a real payment can set. The AI never moves a lead out of these. */
export const LOCKED: LeadStatus[] = ['demo_done', 'enrolled_partial', 'enrolled_full'];

export type Mode = 'auto' | 'busy' | 'off';
export const MODES: Record<Mode, string> = {
  auto: 'AI replies when you have not replied within a few minutes',
  busy: 'Busy: AI replies straight away',
  off: 'Off: AI only tracks leads, never replies',
};

export interface Lead {
  phone: string;
  name?: string;
  profileName?: string;
  course?: string;
  role?: string;
  experience?: string;
  goal?: string;
  preferredTiming?: string;
  location?: string;
  wantsDemo?: 'yes' | 'no' | 'unknown';
  /** Demo class time Karthik committed to (epoch ms). */
  demoAt?: number;
  /** Regular sessions: the batch the student committed to (see batchKey in schedule.ts) ... */
  batch?: string;
  /** ... or, for one-to-one or a custom slot, the timing agreed in words. */
  sessionTiming?: string;
  status: LeadStatus;
  needsKarthik?: boolean;
  handoffReason?: string;
  summary?: string;
  notes?: string;
  paid?: number;
  courseFee?: number;
  balanceDue?: number;
  createdAt: number;
  updatedAt: number;
  lastInboundAt?: number;
  lastInboundId?: string;
  lastOwnerAt?: number;
  lastAiAt?: number;
  history: { status: LeadStatus; at: number; by: 'ai' | 'karthik' | 'payment' }[];
}

export interface Msg { from: 'student' | 'karthik' | 'ai'; text: string; at: number }

const K = {
  lead: (p: string) => `wa:lead:${p}`,
  msgs: (p: string) => `wa:msgs:${p}`,
  index: 'wa:leads',
  seen: (id: string) => `wa:seen:${id}`,
  lock: (p: string) => `wa:lock:${p}`,
  mode: 'wa:mode',
  events: (day: string) => `wa:events:${day}`,
};
const MAX_MSGS = 60;

/** Date in India as YYYY-MM-DD. */
export const istDay = (t = Date.now()) => new Date(t + 5.5 * 3600_000).toISOString().slice(0, 10);

export type LeadEvent =
  | { type: 'new_lead'; phone: string; at: number }
  | { type: 'status'; phone: string; at: number; from: LeadStatus; to: LeadStatus; by: string }
  | { type: 'payment'; phone: string; at: number; amount: number; item: string; plan: string }
  | { type: 'ai_reply'; phone: string; at: number }
  | { type: 'handoff'; phone: string; at: number; reason: string }
  | { type: 'timing'; phone: string; at: number; what: string };

export async function logEvent(e: LeadEvent) {
  const r = redis();
  if (!r) return;
  const key = K.events(istDay(e.at));
  await r.rpush(key, JSON.stringify(e));
  await r.expire(key, 60 * 60 * 24 * 10);
}

export async function eventsFor(day: string): Promise<LeadEvent[]> {
  const r = redis();
  if (!r) return [];
  const raw = await r.lrange<LeadEvent | string>(K.events(day), 0, -1);
  return raw.map((x) => (typeof x === 'string' ? JSON.parse(x) : x));
}

export async function getLead(phone: string) {
  return (await redis()?.get<Lead>(K.lead(phone))) ?? null;
}

export async function saveLead(lead: Lead) {
  const r = redis();
  if (!r) throw new Error('Lead store not configured');
  lead.updatedAt = Date.now();
  await r.set(K.lead(lead.phone), lead);
  await r.zadd(K.index, { score: lead.updatedAt, member: lead.phone });
}

export async function getOrCreateLead(phone: string, profileName?: string) {
  const existing = await getLead(phone);
  if (existing) {
    if (profileName && !existing.profileName) existing.profileName = profileName;
    return { lead: existing, created: false };
  }
  const now = Date.now();
  const lead: Lead = { phone, profileName, status: 'new', createdAt: now, updatedAt: now, history: [{ status: 'new', at: now, by: 'ai' }] };
  return { lead, created: true };
}

/** Changes status, records history and a summary event. Returns true when it changed. */
export async function setStatus(lead: Lead, to: LeadStatus, by: 'ai' | 'karthik' | 'payment') {
  if (lead.status === to) return false;
  const from = lead.status;
  lead.status = to;
  lead.history = [...(lead.history ?? []), { status: to, at: Date.now(), by }].slice(-30);
  await logEvent({ type: 'status', phone: lead.phone, at: Date.now(), from, to, by });
  return true;
}

export async function addMsg(phone: string, m: Msg) {
  const r = redis();
  if (!r) return;
  await r.rpush(K.msgs(phone), JSON.stringify(m));
  await r.ltrim(K.msgs(phone), -MAX_MSGS, -1);
}

export async function getMsgs(phone: string): Promise<Msg[]> {
  const raw = (await redis()?.lrange<Msg | string>(K.msgs(phone), 0, -1)) ?? [];
  return raw.map((x) => (typeof x === 'string' ? JSON.parse(x) : x));
}

/** True the first time a WhatsApp message id is seen (Meta can deliver a webhook twice). */
export async function firstSeen(id: string) {
  const r = redis();
  if (!r) return true;
  return (await r.set(K.seen(id), 1, { nx: true, ex: 60 * 60 * 48 })) === 'OK';
}

export async function withLock<T>(phone: string, fn: () => Promise<T>): Promise<T | undefined> {
  const r = redis();
  if (!r) return fn();
  if ((await r.set(K.lock(phone), 1, { nx: true, ex: 90 })) !== 'OK') return undefined;
  try {
    return await fn();
  } finally {
    await r.del(K.lock(phone));
  }
}

export async function getMode(): Promise<Mode> {
  const m = await redis()?.get<string>(K.mode);
  return m === 'busy' || m === 'off' ? m : 'auto';
}
export async function setMode(m: Mode) {
  await redis()?.set(K.mode, m);
}

/** Most recently active leads first. */
export async function listLeads(limit = 300): Promise<Lead[]> {
  const r = redis();
  if (!r) return [];
  const phones = await r.zrange<string[]>(K.index, 0, limit - 1, { rev: true });
  if (!phones.length) return [];
  const leads = await r.mget<(Lead | null)[]>(...phones.map(K.lead));
  return leads.filter((l): l is Lead => !!l);
}

/** Records a Razorpay course payment against the lead with the same phone number. */
export async function recordPayment(p: { phone: string; name?: string; amount: number; item: string; plan: string; courseFee?: number; balanceDue?: number }) {
  if (!redis() || !p.phone) return;
  const { lead } = await getOrCreateLead(p.phone);
  if (p.name && !lead.name) lead.name = p.name;
  if (!lead.course) lead.course = p.item;
  lead.paid = (lead.paid ?? 0) + p.amount;
  if (p.courseFee) lead.courseFee = p.courseFee;
  lead.balanceDue = p.plan === 'part' ? (p.balanceDue ?? undefined) : 0;
  await setStatus(lead, p.plan === 'part' && (lead.balanceDue ?? 0) > 0 ? 'enrolled_partial' : 'enrolled_full', 'payment');
  await logEvent({ type: 'payment', phone: p.phone, at: Date.now(), amount: p.amount, item: p.item, plan: p.plan });
  await saveLead(lead);
}

export const displayName = (l: Lead) => l.name || l.profileName || `+${l.phone}`;
