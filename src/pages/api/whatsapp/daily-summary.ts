/**
 * GET /api/whatsapp/daily-summary
 * Run by the Vercel cron in vercel.json every evening (9 PM IST). Sends Karthik the lead
 * summary on WhatsApp through the alerts sender (WHATSAPP_TOKEN / WHATSAPP_PHONE_ID, to
 * WHATSAPP_NOTIFY_TO). Set WHATSAPP_SUMMARY_TEMPLATE to an approved utility template with one
 * body variable so it arrives even when you have not messaged that sender in the last 24 hours.
 * Protected by CRON_SECRET (Vercel sends it as a Bearer token). Add ?preview=1 to only see the text.
 */
import type { APIRoute } from 'astro';
import { buildSummary } from '../../../lib/lead-summary';
import { redis } from '../../../lib/leadstore';
import { leadsApi, normalisePhone, notifyOwner, sendText } from '../../../lib/whatsapp';

export const prerender = false;
const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;

export const GET: APIRoute = async ({ request, url }) => {
  const secret = env('CRON_SECRET');
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) return new Response('Unauthorized', { status: 401 });
  if (!redis()) return new Response('Lead store not configured', { status: 503 });

  const text = await buildSummary();
  if (url.searchParams.get('preview') === '1') return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });

  const sent: string[] = [];
  try {
    if (await notifyOwner(text, env('WHATSAPP_SUMMARY_TEMPLATE'))) sent.push('alerts sender');
  } catch (err) {
    console.error(err);
  }
  if (!sent.length) {
    const api = leadsApi();
    const admins = (env('WHATSAPP_ADMIN_NUMBERS') ?? '').split(/[,\s]+/).map(normalisePhone).filter(Boolean);
    for (const to of api ? admins : []) {
      try { await sendText(api!, to, text); sent.push(to); } catch (err) { console.error(err); }
    }
  }
  return new Response(JSON.stringify({ ok: sent.length > 0, sent }), { status: sent.length ? 200 : 502, headers: { 'content-type': 'application/json' } });
};
