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
  const res = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.phoneId)}/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.token}` },
    body: JSON.stringify({ messaging_product: 'whatsapp', to: cfg.to, ...message }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`WhatsApp send failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
}
