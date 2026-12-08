/**
 * GET /api/analytics/daily-visitors
 * Daily Vercel cron (09:00 IST): sends Karthik yesterday's visitor numbers on WhatsApp, read from
 * Vercel Web Analytics. Needs VERCEL_ANALYTICS_TOKEN (a Vercel access token with access to the
 * qa-tech-labs team). ?preview=1 returns the text without sending.
 * Optional WHATSAPP_VISITORS_TEMPLATE: an approved template with one body variable {{1}} for the summary.
 * Without it, the alerts template (WHATSAPP_TEMPLATE) is reused with fields labelled as a visitor report.
 */
import type { APIRoute } from 'astro';
import { sendLeadWhatsApp, whatsappConfig } from '../../../lib/whatsapp';

export const prerender = false;

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

type Row = Record<string, string | number> & { visitors: number; pageviews: number };

async function query(by: string, since: Date, until: Date, limit = 100): Promise<Row[]> {
  const q = new URLSearchParams({
    projectId: env('VERCEL_ANALYTICS_PROJECT_ID') || env('VERCEL_PROJECT_ID') || 'qatechlabs-website',
    teamId: env('VERCEL_ANALYTICS_TEAM_ID') || 'team_BriWfo3hGppoakptSCM9SsHI',
    by, since: since.toISOString(), until: until.toISOString(), limit: String(limit),
  });
  const res = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/aggregate?${q}`, {
    headers: { authorization: `Bearer ${env('VERCEL_ANALYTICS_TOKEN')}` },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Vercel analytics ${res.status}: ${(await res.text().catch(() => '')).slice(0, 200)}`);
  return ((await res.json()) as { data: Row[] }).data ?? [];
}

const sum = (rows: Row[], k: 'visitors' | 'pageviews') => rows.reduce((a, r) => a + (Number(r[k]) || 0), 0);
const top = (rows: Row[], key: string, n: number) =>
  rows.filter((r) => r[key] !== 'Others' && r[key]).slice(0, n).map((r) => `${r[key]} (${r.visitors})`).join(', ') || '-';

export async function buildReport(now = Date.now()) {
  // Yesterday in India time: 00:00 to 24:00 IST.
  const istMidnight = Date.parse(`${new Date(now + 5.5 * 3600_000).toISOString().slice(0, 10)}T00:00:00+05:30`);
  const until = new Date(istMidnight), since = new Date(istMidnight - 86400_000), weekSince = new Date(istMidnight - 7 * 86400_000);
  const [countries, pages, referrers, week] = await Promise.all([
    query('country', since, until),
    query('requestPath', since, until, 6),
    query('referrerHostname', since, until, 6),
    query('country', weekSince, until),
  ]);
  const day = since.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short' });
  const r = {
    day,
    visitors: sum(countries, 'visitors'),
    pageviews: sum(countries, 'pageviews'),
    weekVisitors: sum(week, 'visitors'),
    pages: top(pages, 'requestPath', 4),
    countries: top(countries, 'country', 4),
    sources: top(referrers, 'referrerHostname', 3),
  };
  const text = `qatechlabs.com visitors, ${r.day}: ${r.visitors} visitors, ${r.pageviews} page views. Last 7 days: ${r.weekVisitors} visitors. Top pages: ${r.pages}. Countries: ${r.countries}. Came from: ${r.sources}.`;
  return { ...r, text };
}

export const GET: APIRoute = async ({ request, url }) => {
  // Vercel cron sends "Authorization: Bearer <CRON_SECRET>" when CRON_SECRET is set.
  const secret = env('CRON_SECRET');
  const ok = secret ? request.headers.get('authorization') === `Bearer ${secret}` : (request.headers.get('user-agent') ?? '').startsWith('vercel-cron');
  if (!ok) return json({ error: 'forbidden' }, 403);
  if (!env('VERCEL_ANALYTICS_TOKEN')) return json({ error: 'VERCEL_ANALYTICS_TOKEN is not set' }, 503);

  let report: Awaited<ReturnType<typeof buildReport>>;
  try { report = await buildReport(); } catch (err) { console.error(err); return json({ error: 'analytics_failed' }, 502); }
  if (url.searchParams.get('preview')) return json(report);

  const cfg = whatsappConfig();
  if (!cfg) return json({ error: 'whatsapp_not_configured', report }, 503);
  const tpl = env('WHATSAPP_VISITORS_TEMPLATE');
  try {
    await sendLeadWhatsApp(
      cfg,
      {
        name: `DAILY WEBSITE VISITORS (not a payment), ${report.day}`,
        phone: `${report.visitors} visitors`,
        email: `${report.pageviews} page views`,
        item: `Top pages: ${report.pages}`,
        amount: `Last 7 days: ${report.weekVisitors} visitors`,
        reason: `Countries: ${report.countries}. Came from: ${report.sources}`,
      },
      'qatechlabs.com daily visitors',
      tpl ? { name: tpl, params: [report.text] } : undefined,
    );
  } catch (err) {
    console.error(err);
    return json({ error: 'send_failed', report }, 502);
  }
  return json({ ok: true, report });
};
