/**
 * Test Data Pro licence keys. Server-only (uses node:crypto).
 *
 * key = "QTL." + base64url(JSON{p: plan, m: email, i: payment id, e: expiry ms}) + "." + HMAC-SHA256
 * No database: the key carries its own plan and expiry and is checked with the secret.
 * The expiry is worked out from the payment time, so the same payment always gives the same key,
 * which lets a buyer recover a lost key from their payment ID.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

export interface Licence { p: string; m: string; i: string; e: number }

const mac = (secret: string, payload: string) => createHmac('sha256', secret).update(`testdata-licence:${payload}`).digest('base64url');

export function signLicence(secret: string, data: Licence): string {
  const payload = Buffer.from(JSON.stringify({ p: data.p, m: data.m, i: data.i, e: data.e })).toString('base64url');
  return `QTL.${payload}.${mac(secret, payload)}`;
}

/** Returns the licence if the key is genuine and not expired, else null. */
export function readLicence(secret: string, key: string, now = Date.now()): Licence | null {
  const parts = String(key ?? '').trim().split('.');
  if (parts.length !== 3 || parts[0] !== 'QTL') return null;
  const [, payload, sig] = parts;
  const a = Buffer.from(mac(secret, payload)), b = Buffer.from(sig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString()) as Licence;
    return typeof data.e === 'number' && data.e > now ? data : null;
  } catch {
    return null;
  }
}

/** Licence secret: TESTDATA_LICENCE_SECRET if set, else the Razorpay key secret (already in Vercel). */
export function licenceSecret(): string | null {
  const env = (k: string) => (import.meta.env?.[k] ?? process.env[k]) as string | undefined;
  return env('TESTDATA_LICENCE_SECRET') ?? env('RAZORPAY_KEY_SECRET') ?? null;
}

export const expiryFrom = (paidAtSeconds: number, days: number) => paidAtSeconds * 1000 + days * 86400000;
