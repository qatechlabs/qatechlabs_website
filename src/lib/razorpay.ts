/**
 * Server-only Razorpay helpers. Never import this from client code.
 *
 * Needs two environment variables in the Vercel project (Settings, Environment Variables):
 *   RAZORPAY_KEY_ID      e.g. rzp_live_xxxxxxxx (or rzp_test_xxxxxxxx while testing)
 *   RAZORPAY_KEY_SECRET  the matching secret from Razorpay Dashboard, Account & Settings, API Keys
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

export function razorpayKeys() {
  const keyId = import.meta.env.RAZORPAY_KEY_ID ?? process.env.RAZORPAY_KEY_ID;
  const keySecret = import.meta.env.RAZORPAY_KEY_SECRET ?? process.env.RAZORPAY_KEY_SECRET;
  return keyId && keySecret ? { keyId, keySecret } : null;
}

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

/** Creates a Razorpay order. Amount is in paise. */
export async function createOrder(
  keys: { keyId: string; keySecret: string },
  input: { amount: number; receipt: string; notes: Record<string, string> },
) {
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: razorpayAuth(keys),
    },
    body: JSON.stringify({ amount: input.amount, currency: 'INR', receipt: input.receipt, notes: input.notes }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Razorpay order failed (${res.status}): ${detail.slice(0, 300)}`);
  }
  return (await res.json()) as { id: string; amount: number; currency: string };
}

/** Checks the signature Razorpay Checkout returns after a successful payment. */
export function verifySignature(secret: string, orderId: string, paymentId: string, signature: string) {
  const expected = createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature), 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}

export function razorpayAuth(keys: { keyId: string; keySecret: string }) {
  return 'Basic ' + Buffer.from(`${keys.keyId}:${keys.keySecret}`).toString('base64');
}

/** Reads an order back from Razorpay so we trust its notes, not the browser. */
export async function fetchOrder(keys: { keyId: string; keySecret: string }, orderId: string) {
  const res = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`, {
    headers: { authorization: razorpayAuth(keys) },
  });
  if (!res.ok) throw new Error(`Razorpay order lookup failed (${res.status})`);
  return (await res.json()) as { id: string; status: string; notes: Record<string, string> };
}

/**
 * Signed, expiring download tokens for premium resources.
 * token = base64url(JSON{r,f,p,e}) + "." + HMAC-SHA256(payload, secret)
 */
export function signDownload(secret: string, data: { r: string; f: string; p: string; days?: number }) {
  const payload = Buffer.from(
    JSON.stringify({ r: data.r, f: data.f, p: data.p, e: Date.now() + (data.days ?? 30) * 86400000 }),
  ).toString('base64url');
  const sig = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function readDownload(secret: string, token: string) {
  const [payload, sig] = String(token).split('.');
  if (!payload || !sig) return null;
  const expected = createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(expected), b = Buffer.from(sig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString()) as { r: string; f: string; p: string; e: number };
    return data.e > Date.now() ? data : null;
  } catch {
    return null;
  }
}

/** Reads a payment back from Razorpay (status, order, email, time). */
export async function fetchPayment(keys: { keyId: string; keySecret: string }, paymentId: string) {
  const res = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { authorization: razorpayAuth(keys) },
  });
  if (!res.ok) throw new Error(`Razorpay payment lookup failed (${res.status})`);
  return (await res.json()) as { id: string; status: string; order_id: string; email?: string; created_at: number };
}
