/**
 * POST /api/testdata/recover  Body: { paymentId, email }
 * Gives back a lost Test Data Pro or Test Data Masking key. The payment is looked up with Razorpay and the email must match
 * the one used at checkout, so only the buyer can recover it.
 */
import type { APIRoute } from 'astro';
import { json, razorpayKeys } from '../../../lib/razorpay';
import { licenceSecret } from '../../../lib/license';
import { licenceForPayment } from '../../../lib/pro';
import { maskingLicenceForPayment, maskingPrivateKey } from '../../../lib/masking-licence';

export const prerender = false;

const recent = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now(), hits = (recent.get(key) ?? []).filter((t) => now - t < 3600_000);
  hits.push(now); recent.set(key, hits);
  return hits.length > 10;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const keys = razorpayKeys(), secret = licenceSecret(), pem = maskingPrivateKey();
  if (!keys || (!secret && !pem)) return json({ ok: false, error: 'not_configured' }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'bad_request' }, 400); }
  const paymentId = String(body.paymentId ?? '').trim();
  const email = String(body.email ?? '').trim().slice(0, 120);
  if (!/^pay_[A-Za-z0-9]{6,40}$/.test(paymentId) || !/^\S+@\S+\.\S+$/.test(email)) return json({ ok: false, error: 'bad_request' }, 400);
  let ip = 'unknown';
  try { ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || clientAddress; } catch { /* not available */ }
  if (limited(ip)) return json({ ok: false, error: 'too_many' }, 429);
  try {
    const lic = (secret ? await licenceForPayment(keys, secret, paymentId, email) : null)
      ?? (pem ? await maskingLicenceForPayment(keys, pem, paymentId, email) : null);
    return lic ? json({ ok: true, ...lic }) : json({ ok: false, error: 'not_found' }, 404);
  } catch {
    return json({ ok: false, error: 'not_found' }, 404);
  }
};
