/**
 * Course completion certificates without a database. Everything printed on a certificate travels in its
 * verify link as a signed token, so the verify page only has to check the signature. No imports besides
 * node:crypto, so tests can load it.
 *
 * A certificate stays valid for as long as CERTIFICATE_SECRET stays the same. Changing that secret makes
 * every certificate issued before the change fail verification, so set it once and keep it.
 */
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

/** n: student name, c: course slug, t: course title as printed, h: hours, s: live sessions, d: completion date (YYYY-MM-DD), r: random, so two certificates never share an ID. */
export interface Certificate { n: string; c: string; t: string; h: number; s: number; d: string; r: string }

const mac = (secret: string, payload: string) => createHmac('sha256', secret).update(`certificate:${payload}`).digest().subarray(0, 18).toString('base64url');

export function signCertificate(secret: string, cert: Omit<Certificate, 'r'> & { r?: string }): string {
  if (!secret) throw new Error('certificate_secret_missing');
  const payload = Buffer.from(JSON.stringify({ ...cert, r: cert.r ?? randomBytes(4).toString('hex') })).toString('base64url');
  return `${payload}.${mac(secret, payload)}`;
}

export function readCertificate(secret: string, token: unknown): Certificate | null {
  const parts = String(token ?? '').split('.');
  if (parts.length !== 2 || !secret || parts[0].length > 1200) return null;
  const a = Buffer.from(mac(secret, parts[0])), b = Buffer.from(parts[1]);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const c = JSON.parse(Buffer.from(parts[0], 'base64url').toString()) as Certificate;
    return typeof c.n === 'string' && typeof c.t === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(c.d) ? c : null;
  } catch {
    return null;
  }
}

/** The ID printed on the certificate. It is worked out from the token, so it cannot be changed on its own. */
export const certificateId = (token: string, cert: Certificate) => `QTL-${cert.d.slice(0, 4)}-${createHash('sha256').update(token).digest('hex').slice(0, 8).toUpperCase()}`;

export const verifyUrl = (token: string, origin = 'https://www.qatechlabs.com') => `${origin}/verify?c=${token}`;

export const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Tidy a typed name: single spaces, no control characters, at most 60 characters. */
export const cleanName = (s: unknown) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);

export const sameKey = (given: unknown, expected: string) => {
  const a = createHash('sha256').update(String(given ?? '')).digest(), b = createHash('sha256').update(expected).digest();
  return Boolean(expected) && timingSafeEqual(a, b);
};
