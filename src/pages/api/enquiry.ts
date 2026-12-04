/**
 * POST /api/enquiry   Body: { name, email, phone?, interest, message }
 * Called by the contact form after it emails the enquiry through Web3Forms, so that Karthik also
 * gets a WhatsApp alert. Uses the same alerts sender and template as /api/lead (the template's
 * "item" carries the course of interest and "reason" carries the message).
 */
import type { APIRoute } from 'astro';
import { sendLeadWhatsApp, whatsappConfig } from '../../lib/whatsapp';

export const prerender = false;

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

// Light per-instance limit so the form cannot be used to flood the owner's WhatsApp.
const recent = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now(), hits = (recent.get(key) ?? []).filter((t) => now - t < 3600_000);
  hits.push(now); recent.set(key, hits);
  return hits.length > 5;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const f = (k: string, max: number) => String(b[k] ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
  const name = f('name', 80), email = f('email', 120), phone = f('phone', 30), interest = f('interest', 80), message = f('message', 400);
  if (b.botcheck || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) return json({ error: 'bad_request' }, 400);
  let ip = 'unknown';
  try { ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || clientAddress; } catch { /* not available */ }
  if (limited(ip)) return json({ ok: true, whatsapp: false });

  const cfg = whatsappConfig();
  if (!cfg) return json({ ok: true, whatsapp: false });
  try {
    // Preferred: a separate approved template WHATSAPP_ENQUIRY_TEMPLATE with 5 body variables
    // {{1}} name, {{2}} phone, {{3}} email, {{4}} course, {{5}} message.
    // Without it, the payment template is reused with fields that say clearly it is only an enquiry.
    const enquiryTemplate = env('WHATSAPP_ENQUIRY_TEMPLATE');
    await sendLeadWhatsApp(
      cfg,
      { name: `NEW ENQUIRY (not a payment) from ${name}`, phone: phone || 'not given', email, item: interest, amount: 'No payment, enquiry only', reason: `Enquiry message: ${message}` },
      'New enquiry on qatechlabs.com',
      enquiryTemplate ? { name: enquiryTemplate, params: [name, phone || 'not given', email, interest, message] } : undefined,
    );
    return json({ ok: true, whatsapp: true });
  } catch (err) {
    console.error(err);
    return json({ ok: true, whatsapp: false });
  }
};
