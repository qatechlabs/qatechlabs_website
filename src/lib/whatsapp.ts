/**
 * Server-only WhatsApp alerts to the business owner, through Meta's official WhatsApp Cloud API.
 * Optional: without these Vercel environment variables, alerts go by email only.
 *   WHATSAPP_TOKEN       permanent access token of a Meta system user (secret)
 *   WHATSAPP_PHONE_ID    "Phone number ID" of the WhatsApp Business sender number
 *   WHATSAPP_NOTIFY_TO   number that receives alerts, digits with country code (default: site WhatsApp)
 *   WHATSAPP_TEMPLATE    approved template name with 6 body variables:
 *                        {{1}} name, {{2}} phone, {{3}} email, {{4}} item, {{5}} amount, {{6}} reason
 *                        Leave unset to send plain text, which WhatsApp only delivers within 24 hours
 *                        of the receiving number last messaging the sender number.
 *   WHATSAPP_TEMPLATE_LANG  template language code (default en)
 */
const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;
/** Graph API base; override only to pin another API version. */
const graph = () => (env('WHATSAPP_GRAPH_URL') || 'https://graph.facebook.com/v21.0').replace(/\/$/, '');

export function whatsappConfig() {
  // Alternative names are accepted so a slightly different spelling in Vercel still works.
  const token = env('WHATSAPP_TOKEN'), phoneId = env('WHATSAPP_PHONE_ID') || env('WHATSAPP_PHONE_NUMBER_ID');
  if (!token || !phoneId) return null;
  return { token, phoneId, to: (env('WHATSAPP_NOTIFY_TO') || env('WHATSAPP_ALERT_TO') || '919908313169').replace(/\D/g, ''), template: env('WHATSAPP_TEMPLATE'), lang: env('WHATSAPP_TEMPLATE_LANG') || 'en' };
}

export type Lead = { name: string; phone: string; email: string; item: string; amount: string; reason: string };

/**
 * Sends one alert. `template` overrides WHATSAPP_TEMPLATE with another approved template and its
 * own body variables (in order), for example a separate enquiry template.
 */
export async function sendLeadWhatsApp(
  cfg: NonNullable<ReturnType<typeof whatsappConfig>>,
  lead: Lead,
  heading = 'Payment not completed on qatechlabs.com',
  template?: { name: string; params: string[] },
) {
  const one = (s: string) => s.replace(/\s+/g, ' ').trim().slice(0, 200) || '-'; // template variables cannot contain new lines
  const tpl = template ?? (cfg.template ? { name: cfg.template, params: [lead.name, lead.phone, lead.email, lead.item, lead.amount, lead.reason] } : null);
  const message = tpl
    ? {
        type: 'template',
        template: {
          name: tpl.name,
          language: { code: cfg.lang },
          components: [{ type: 'body', parameters: tpl.params.map((t) => ({ type: 'text', text: one(t) })) }],
        },
      }
    : {
        type: 'text',
        text: { body: `${heading}\n\nName: ${lead.name}\nPhone: ${lead.phone}\nEmail: ${lead.email}\nItem: ${lead.item}\nAmount: ${lead.amount}\nWhat happened: ${lead.reason}` },
      };
  const res = await fetch(`${graph()}/${encodeURIComponent(cfg.phoneId)}/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.token}` },
    body: JSON.stringify({ messaging_product: 'whatsapp', to: cfg.to, ...message }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`WhatsApp send failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
}

/* ------------------------------------------------------------------ */
/* Two-way chat on the student-facing number (the AI lead assistant).  */
/* ------------------------------------------------------------------ */

/**
 * The number students message. Separate from the alerts sender above.
 *   WHATSAPP_LEADS_PROVIDER  'meta' (default: your own Meta app, Graph API) or '360dialog'
 *                            (needed for coexistence through 360dialog; same message format)
 *   WHATSAPP_LEADS_TOKEN     Meta system-user token, or the 360dialog API key
 *   WHATSAPP_LEADS_PHONE_ID  Meta "Phone number ID" (not needed for 360dialog)
 *   WHATSAPP_APP_SECRET      Meta app secret, used to check webhook signatures (Meta only)
 *   WHATSAPP_VERIFY_TOKEN    any random text; Meta asks for it once when you add the webhook,
 *                            and 360dialog webhooks must call /api/whatsapp/webhook?key=<this>
 */
export function leadsApi() {
  const provider = (env('WHATSAPP_LEADS_PROVIDER') || 'meta').toLowerCase() === '360dialog' ? '360dialog' : 'meta';
  const token = env('WHATSAPP_LEADS_TOKEN');
  const phoneId = env('WHATSAPP_LEADS_PHONE_ID');
  if (!token || (provider === 'meta' && !phoneId)) return null;
  const url = provider === '360dialog' ? 'https://waba-v2.360dialog.io/messages' : `${graph()}/${encodeURIComponent(phoneId!)}/messages`;
  const headers: Record<string, string> = provider === '360dialog' ? { 'D360-API-KEY': token } : { authorization: `Bearer ${token}` };
  return { provider, url, headers } as const;
}
export type LeadsApi = NonNullable<ReturnType<typeof leadsApi>>;

async function post(api: LeadsApi, body: Record<string, unknown>) {
  const res = await fetch(api.url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...api.headers },
    body: JSON.stringify({ messaging_product: 'whatsapp', ...body }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`WhatsApp API ${res.status}: ${(await res.text().catch(() => '')).slice(0, 300)}`);
  return (await res.json().catch(() => ({}))) as { messages?: { id: string }[] };
}

/** Free-form text. WhatsApp only delivers it within 24 hours of the person's last message. */
export async function sendText(api: LeadsApi, to: string, text: string) {
  const out = await post(api, { recipient_type: 'individual', to, type: 'text', text: { body: text.slice(0, 4000), preview_url: true } });
  return out.messages?.[0]?.id;
}

/** Shows the blue ticks on the student's message. Failures are ignored. */
export async function markRead(api: LeadsApi, messageId: string) {
  await post(api, { status: 'read', message_id: messageId }).catch(() => {});
}

/** Checks Meta's X-Hub-Signature-256 header against the raw request body. */
export async function validSignature(rawBody: string, header: string | null, appSecret: string) {
  if (!header?.startsWith('sha256=')) return false;
  const { createHmac, timingSafeEqual } = await import('node:crypto');
  const expected = Buffer.from(createHmac('sha256', appSecret).update(rawBody).digest('hex'));
  const got = Buffer.from(header.slice(7));
  return expected.length === got.length && timingSafeEqual(expected, got);
}

/** Digits only, with India's 91 added to a bare 10-digit mobile number. */
export function normalisePhone(raw: string) {
  const d = String(raw ?? '').replace(/\D/g, '').replace(/^0+/, '');
  return d.length === 10 ? `91${d}` : d;
}

/** Sends a message to the owner through the alerts sender: a template when one is set, else plain text. */
export async function notifyOwner(text: string, templateName?: string) {
  const cfg = whatsappConfig();
  if (!cfg) return false;
  const message = templateName
    ? { type: 'template', template: { name: templateName, language: { code: cfg.lang }, components: [{ type: 'body', parameters: [{ type: 'text', text: text.replace(/\s*\n+\s*/g, ' | ').slice(0, 1000) }] }] } }
    : { type: 'text', text: { body: text.slice(0, 4000) } };
  const res = await fetch(`${graph()}/${encodeURIComponent(cfg.phoneId)}/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.token}` },
    body: JSON.stringify({ messaging_product: 'whatsapp', to: cfg.to, ...message }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`WhatsApp send failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
  return true;
}
