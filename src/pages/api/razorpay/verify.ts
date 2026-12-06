/**
 * POST /api/razorpay/verify
 * Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 * Confirms the payment really came from Razorpay. For a premium resource it
 * also returns a signed download link (valid 30 days).
 */
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { fetchOrder, json, razorpayKeys, signDownload, verifySignature } from '../../../lib/razorpay';
import { sendLeadWhatsApp, whatsappConfig } from '../../../lib/whatsapp';

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;
const seen = new Set<string>(); // one alert per payment per instance (the browser calls verify once)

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
    const order = await fetchOrder(keys, orderId) as Awaited<ReturnType<typeof fetchOrder>> & { amount?: number; amount_paid?: number };
    await alertPaid(order, paymentId).catch((err) => console.error(err));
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

/**
 * WhatsApp alert to Karthik for a successful payment. Uses WHATSAPP_PAYMENT_TEMPLATE (approved
 * template, 6 variables: name, phone, email, item, amount, payment details) when set; otherwise the
 * payment-alert template WHATSAPP_TEMPLATE with fields that say clearly the payment was received.
 */
async function alertPaid(order: { notes?: Record<string, string>; amount?: number; amount_paid?: number }, paymentId: string) {
  const cfg = whatsappConfig();
  if (!cfg || seen.has(paymentId)) return;
  seen.add(paymentId);
  const n = order.notes ?? {};
  const paise = order.amount_paid || order.amount || 0;
  const amount = paise ? `Rs ${(paise / 100).toLocaleString('en-IN')}` : '-';
  const details = [
    n.plan === 'part' ? `60% part payment, balance due Rs ${Number(n.balance_due || 0).toLocaleString('en-IN')}` : 'Paid in full',
    `Razorpay payment ${paymentId}`,
  ].join('. ');
  const tpl = env('WHATSAPP_PAYMENT_TEMPLATE');
  await sendLeadWhatsApp(
    cfg,
    { name: `PAYMENT RECEIVED (successful) from ${n.name ?? ''}`, phone: n.phone ?? '', email: n.email ?? '', item: n.item ?? n.item_id ?? '', amount: `${amount} PAID`, reason: `Payment successful. ${details}` },
    'Payment received on qatechlabs.com',
    tpl ? { name: tpl, params: [n.name ?? '', n.phone ?? '', n.email ?? '', n.item ?? n.item_id ?? '', amount, details] } : undefined,
  );
}
