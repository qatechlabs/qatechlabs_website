/**
 * POST /api/razorpay/verify
 * Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 * Confirms the payment really came from Razorpay. For a premium resource it
 * also returns a signed download link (valid 30 days).
 */
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { fetchOrder, json, razorpayKeys, signDownload, verifySignature } from '../../../lib/razorpay';
import { firstSeen, recordPayment } from '../../../lib/leadstore';
import { normalisePhone } from '../../../lib/whatsapp';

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
  try {
    const order = (await fetchOrder(keys, orderId)) as Awaited<ReturnType<typeof fetchOrder>> & { amount?: number };
    if (order.notes?.kind !== 'resource' && order.notes?.phone && (await firstSeen(`pay:${paymentId}`))) {
      // Mark the WhatsApp lead with the same number as enrolled (part or fully paid).
      const n = order.notes;
      await recordPayment({
        phone: normalisePhone(n.phone), name: n.name, amount: (order.amount ?? 0) / 100, item: n.item ?? n.item_id ?? 'Course', plan: n.plan ?? 'full',
        courseFee: n.course_fee ? Number(n.course_fee) : undefined, balanceDue: n.balance_due ? Number(n.balance_due) : undefined,
      }).catch((err) => console.error('lead payment update failed', err));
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
  return json({ ok: true, paymentId, downloads });
};
