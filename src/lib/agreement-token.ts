/** Signed tokens and helpers for enrolment agreement acceptance. No imports besides node:crypto, so tests can load it. */
import { createHash, createHmac, randomInt, randomBytes, timingSafeEqual } from 'node:crypto';

const mac = (secret: string, kind: string, payload: string) => createHmac('sha256', secret).update(`agreement-${kind}:${payload}`).digest('base64url');

export function signToken(secret: string, kind: 'otp' | 'acc', data: object): string {
  const payload = Buffer.from(JSON.stringify(data)).toString('base64url');
  return `${payload}.${mac(secret, kind, payload)}`;
}

export function readToken<T extends { exp: number }>(secret: string, kind: 'otp' | 'acc', token: unknown, now = Date.now()): T | null {
  const parts = String(token ?? '').split('.');
  if (parts.length !== 2 || !secret) return null;
  const a = Buffer.from(mac(secret, kind, parts[0])), b = Buffer.from(parts[1]);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(parts[0], 'base64url').toString()) as T;
    return typeof data.exp === 'number' && data.exp > now ? data : null;
  } catch {
    return null;
  }
}

export const hashCode = (secret: string, code: string, nonce: string) => createHmac('sha256', secret).update(`otp:${nonce}:${code}`).digest('base64url');
export const newCode = () => String(randomInt(0, 1_000_000)).padStart(6, '0');
export const newId = () => `AGR-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${randomBytes(4).toString('hex').toUpperCase()}`;
export const normPhone = (p: string) => { const d = p.replace(/\D/g, ''); return d.length === 10 ? `91${d}` : d; };
export const normName = (s: string) => s.toLowerCase().replace(/[^a-zऀ-෿]+/g, ' ').trim();
export const fingerprint = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 16);

export interface OtpToken { exp: number; n: string; h: string; e: string; p: string; c: string; ch: string }
export interface Acceptance { exp: number; id: string; v: string; c: string; nm: string; e: string; p: string; at: string; ip: string; ua: string; otp: string; /** total fee (INR) the student saw and signed for */ fee: number }

