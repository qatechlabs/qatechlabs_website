/**
 * POST /api/lead   Body: { orderId, reason }
 * Called by the payment form when someone starts a payment and does not finish it.
 * The person's details are read back from the Razorpay order (never trusted from the browser),
 * so this endpoint cannot be used to send arbitrary messages. Sends a WhatsApp alert to the
 * owner when the WhatsApp Cloud API is configured; the browser also emails the lead via Web3Forms.
 */
import type { APIRoute } from 'astro';
import { fetchOrder, json, razorpayKeys } from '../../lib/razorpay';
import { sendLeadWhatsApp, whatsappConfig } from '../../lib/whatsapp';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const keys = razorpayKeys();
  if (!keys) return json({ error: 'not_configured' }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const orderId = String(body.orderId ?? '');
  if (!/^order_[A-Za-z0-9]{6,40}$/.test(orderId)) return json({ error: 'bad_request' }, 400);
  const reason = String(body.reason ?? '').replace(/\s+/g, ' ').trim().slice(0, 200) || 'Payment window closed before paying';

  let order: Awaited<ReturnType<typeof fetchOrder>> & { amount?: number };
  try { order = await fetchOrder(keys, orderId); } catch { return json({ error: 'unknown_order' }, 404); }
  if (order.status === 'paid') return json({ ok: true, paid: true, whatsapp: false });

  const n = order.notes ?? {};
  const cfg = whatsappConfig();
  if (!cfg) return json({ ok: true, whatsapp: false });
  try {
    await sendLeadWhatsApp(cfg, {
      name: n.name ?? '', phone: n.phone ?? '', email: n.email ?? '', item: n.item ?? n.item_id ?? '',
      amount: order.amount ? `Rs ${(order.amount / 100).toLocaleString('en-IN')}` : '', reason,
    });
    return json({ ok: true, whatsapp: true });
  } catch (err) {
    console.error(err);
    return json({ ok: true, whatsapp: false });
  }
};
