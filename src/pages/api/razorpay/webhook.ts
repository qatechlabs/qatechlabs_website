/**
 * POST /api/razorpay/webhook
 * Razorpay calls this for the "payment.captured" event, even if the buyer closed the tab right
 * after paying. It sends Karthik the "payment received" WhatsApp alert.
 * Setup: Razorpay Dashboard > Accounts & Settings > Webhooks > Add new webhook
 *   URL https://www.qatechlabs.com/api/razorpay/webhook, event payment.captured, a secret you choose,
 *   and the same secret in Vercel as RAZORPAY_WEBHOOK_SECRET.
 */
import type { APIRoute } from 'astro';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { fetchOrder, json, razorpayKeys } from '../../../lib/razorpay';
import { alertPaid, webhookSecret } from '../../../lib/payment-alert';

export const prerender = false;

function validSignature(raw: string, signature: string | null, secret: string) {
  if (!signature) return false;
  const a = Buffer.from(createHmac('sha256', secret).update(raw).digest('hex'), 'utf8');
  const b = Buffer.from(signature, 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}

export const POST: APIRoute = async ({ request }) => {
  const secret = webhookSecret();
  const keys = razorpayKeys();
  if (!secret || !keys) return json({ error: 'not_configured' }, 503);
  const raw = await request.text();
  if (!validSignature(raw, request.headers.get('x-razorpay-signature'), secret)) return json({ error: 'bad_signature' }, 401);

  let body: { event?: string; payload?: { payment?: { entity?: { id?: string; order_id?: string; amount?: number; email?: string; contact?: string } } } };
  try { body = JSON.parse(raw); } catch { return json({ error: 'bad_request' }, 400); }
  if (body.event !== 'payment.captured') return json({ ok: true, ignored: body.event ?? null });

  const p = body.payload?.payment?.entity ?? {};
  if (!p.id) return json({ ok: true });
  try {
    // Name, course and plan live on the order we created; fall back to the payment's own details.
    const order = p.order_id ? await fetchOrder(keys, p.order_id).catch(() => null) : null;
    const notes = { email: p.email ?? '', phone: p.contact ?? '', ...(order?.notes ?? {}) };
    await alertPaid({ notes, amount_paid: p.amount }, p.id);
  } catch (err) {
    console.error(err);
  }
  return json({ ok: true });
};
