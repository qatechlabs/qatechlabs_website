/**
 * POST /api/razorpay/verify
 * Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 * Confirms the payment really came from Razorpay. For a premium resource it
 * also returns a signed download link (valid 30 days). For Test Data Pro it returns the licence key.
 */
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { fetchOrder, json, razorpayKeys, signDownload, verifySignature } from '../../../lib/razorpay';
import { alertPaid, webhookSecret } from '../../../lib/payment-alert';
import { licenceForPayment } from '../../../lib/pro';
import { licenceSecret } from '../../../lib/license';
import { maskingLicenceForPayment, maskingPrivateKey } from '../../../lib/masking-licence';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const keys = razorpayKeys();
  if (!keys) return json({ error: 'not_configured' }, 503);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  const orderId = String(body.razorpay_order_id ?? '');
  const paymentId = String(body.razorpay_payment_id ?? '');
  const signature = String(body.razorpay_signature ?? '');
  if (!orderId || !paymentId || !signature) return json({ error: 'bad_request' }, 400);

  if (!verifySignature(keys.keySecret, orderId, paymentId, signature)) {
    console.error('Razorpay signature mismatch', { orderId, paymentId });
    return json({ ok: false, error: 'signature_mismatch' }, 400);
  }

  // What was bought comes from the order Razorpay holds, not from the browser.
  let downloads: { label: string; url: string }[] = [];
  let licence: { key: string; plan: string; expires: string; product?: string; company?: string } | null = null;
  try {
    const order = await fetchOrder(keys, orderId) as Awaited<ReturnType<typeof fetchOrder>> & { amount?: number; amount_paid?: number };
    // With the Razorpay webhook set up, the webhook sends the alert (it also covers closed tabs).
    if (!webhookSecret()) await alertPaid(order, paymentId).catch((err) => console.error(err));
    if (order.notes?.kind === 'pro') {
      const secret = licenceSecret();
      if (secret) licence = await licenceForPayment(keys, secret, paymentId);
    }
    if (order.notes?.kind === 'masking') {
      const pem = maskingPrivateKey();
      if (pem) licence = await maskingLicenceForPayment(keys, pem, paymentId);
      else console.error('TESTVAULT_LICENCE_PRIVATE_KEY is not set: masking key not issued', { paymentId });
    }
    if (order.notes?.kind === 'resource') {
      const res = await getEntry('resources', order.notes.item_id);
      if (res) {
        const files = [{ f: `${res.id}.pdf`, label: 'Download PDF' }];
        if (res.data.bundle) files.push({ f: res.data.bundle, label: `Download ${res.data.bundle.split('.').pop()?.toUpperCase()} file` });
        downloads = files.map((x) => ({
          label: x.label,
          url: `/api/download?t=${signDownload(keys.keySecret, { r: res.id, f: x.f, p: paymentId })}`,
        }));
      }
    }
  } catch (err) {
    console.error(err);
  }
  return json({ ok: true, paymentId, downloads, licence });
};

