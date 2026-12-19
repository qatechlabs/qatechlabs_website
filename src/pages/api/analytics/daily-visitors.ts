/**
 * GET /api/analytics/daily-visitors
 * Daily Vercel cron (09:00 IST): sends Karthik yesterday's visitor numbers, compared with the day before
 * and with a 7-day graph, read from Vercel Web Analytics. Needs VERCEL_ANALYTICS_TOKEN (a Vercel access
 * token with access to the qa-tech-labs team). ?preview=1 returns the report without sending; add &html=1
 * to see the email.
 *   WHATSAPP_VISITORS_TEMPLATE  approved template with SIX body variables: date, visitors, page views,
 *                               last 7 days, top pages, where visitors came from. Without it the payment
 *                               alert template is reused with the same six lines.
 *   VISITORS_REPORT_EMAIL       optional; also emails the report with a bar chart (needs RESEND_API_KEY
 *                               and OTP_FROM_EMAIL). On Mondays the same address also gets the WEEKLY report
 *                               as a PDF (Monday to Sunday just ended, against the week before).
 *                               ?weekly=1 sends the weekly PDF on any day; ?preview=1&weekly=1 returns the PDF.
 *                               On the 1st of each month it also gets the MONTHLY report (the month just ended,
 *                               against the month before). ?monthly=1 sends it on any day; add &preview=1 to see it.
 */
import type { APIRoute } from 'astro';
import { sendLeadWhatsApp, whatsappConfig } from '../../../lib/whatsapp';
import { weeklyPdf, change, type Week, type Ranked } from '../../../lib/visitors-weekly';
// Brand fonts for the weekly PDF, bundled into the function as base64.
import fontDisplay from '@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff?inline';
import fontRegular from '@fontsource/geist/files/geist-latin-400-normal.woff?inline';
import fontBold from '@fontsource/geist/files/geist-latin-600-normal.woff?inline';

const bytes = (dataUrl: string) => new Uint8Array(Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64'));
const pdfFonts = () => ({ display: bytes(fontDisplay), regular: bytes(fontRegular), bold: bytes(fontBold) });
import { monthBounds, monthlyHtml, monthlyText, type Month } from '../../../lib/visitors-monthly';
import { arrow, compare, emailHtml, emailText, whatsappParams, type Report } from '../../../lib/visitors-report';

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

export async function buildReport(now = Date.now()): Promise<Report & { text: string }> {
  // Yesterday in India time: 00:00 to 24:00 IST, plus the six days before it for the comparison and graph.
  const istMidnight = Date.parse(`${new Date(now + 5.5 * 3600_000).toISOString().slice(0, 10)}T00:00:00+05:30`);
  const at = (daysBack: number) => new Date(istMidnight - daysBack * 86400_000);
  const until = at(0), since = at(1);
  const [pages, referrers, week, ...perDay] = await Promise.all([
    query('requestPath', since, until, 6),
    query('referrerHostname', since, until, 6),
    query('country', at(7), until),
    ...[7, 6, 5, 4, 3, 2, 1].map((n) => query('country', at(n), at(n - 1))),
  ]);
  const label = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', ...o });
  const days = perDay.map((rows, i) => ({ label: label(at(7 - i), { weekday: 'short' }), visitors: sum(rows, 'visitors'), pageviews: sum(rows, 'pageviews') }));
  const today = days[6], before = days[5];
  const r: Report = {
    day: label(since, { weekday: 'short', day: 'numeric', month: 'short' }),
    visitors: today.visitors, pageviews: today.pageviews, prevVisitors: before.visitors, prevPageviews: before.pageviews,
    weekVisitors: sum(week, 'visitors'), days,
    pages: top(pages, 'requestPath', 4),
    countries: top(perDay[6], 'country', 4),
    sources: top(referrers, 'referrerHostname', 3),
  };
  return { ...r, text: emailText(r) };
}

const ranked = (rows: Row[], key: string, n: number): Ranked[] =>
  rows.filter((r) => r[key] && r[key] !== 'Others').slice(0, n).map((r) => ({ name: String(r[key]), visitors: Number(r.visitors) || 0 }));

/** The 7 days that ended at the last India midnight, with the 7 days before them for comparison. */
export async function buildWeek(now = Date.now()): Promise<Week> {
  const istMidnight = Date.parse(`${new Date(now + 5.5 * 3600_000).toISOString().slice(0, 10)}T00:00:00+05:30`);
  const at = (daysBack: number) => new Date(istMidnight - daysBack * 86400_000);
  const back = Array.from({ length: 14 }, (_, i) => 14 - i); // 14 .. 1
  const [pages, referrers, week, prevWeek, ...perDay] = await Promise.all([
    query('requestPath', at(7), at(0), 12),
    query('referrerHostname', at(7), at(0), 12),
    query('country', at(7), at(0)),
    query('country', at(14), at(7)),
    ...back.map((n) => query('country', at(n), at(n - 1))),
  ]);
  const label = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', ...o });
  const all = perDay.map((rows, i) => ({ label: label(at(back[i]), { weekday: 'short' }), date: label(at(back[i]), { day: 'numeric', month: 'short' }), visitors: sum(rows, 'visitors'), pageviews: sum(rows, 'pageviews') }));
  return {
    range: `${label(at(7), { weekday: 'short', day: 'numeric', month: 'short' })} to ${label(at(1), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}`,
    days: all.slice(7), prevDays: all.slice(0, 7),
    visitors: sum(week, 'visitors'), prevVisitors: sum(prevWeek, 'visitors'),
    pageviews: sum(week, 'pageviews'), prevPageviews: sum(prevWeek, 'pageviews'),
    pages: ranked(pages, 'requestPath', 10), countries: ranked(week, 'country', 10), sources: ranked(referrers, 'referrerHostname', 10),
  };
}

async function sendWeeklyEmail(w: Week) {
  const key = env('RESEND_API_KEY'), from = env('OTP_FROM_EMAIL'), to = env('VISITORS_REPORT_EMAIL');
  if (!key || !from || !to) return false;
  const pdf = Buffer.from(await weeklyPdf(w, pdfFonts())).toString('base64');
  const body = `Weekly website visitors, ${w.range}\n\nVisitors: ${w.visitors}, ${change(w.visitors, w.prevVisitors)}\nPage views: ${w.pageviews}, ${change(w.pageviews, w.prevPageviews)}\n\nVisitors counts each person once a day, however often they return that day. The full report is attached as a PDF.`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: to.split(',').map((x) => x.trim()).filter(Boolean), subject: `Weekly website visitors, ${w.range}: ${w.visitors}`, text: body, attachments: [{ filename: `qatechlabs-visitors-${new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10)}.pdf`, content: pdf }] }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Weekly email failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
  return true;
}

/** The India calendar month that just ended, with the month before it for comparison. */
export async function buildMonth(now = Date.now()): Promise<Month> {
  const b = monthBounds(now), start = new Date(b.start), end = new Date(b.end);
  const count = Math.round((b.end - b.start) / 86400_000);
  const [pages, referrers, month, prev, ...perDay] = await Promise.all([
    query('requestPath', start, end, 12),
    query('referrerHostname', start, end, 12),
    query('country', start, end),
    query('country', new Date(b.prevStart), start),
    ...Array.from({ length: count }, (_, i) => query('country', new Date(b.start + i * 86400_000), new Date(b.start + (i + 1) * 86400_000))),
  ]);
  const name = (d: Date) => d.toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', month: 'long', year: 'numeric' });
  return {
    name: name(start), prevName: name(new Date(b.prevStart)),
    visitors: sum(month, 'visitors'), prevVisitors: sum(prev, 'visitors'),
    pageviews: sum(month, 'pageviews'), prevPageviews: sum(prev, 'pageviews'),
    days: perDay.map((rows, i) => ({ date: i + 1, visitors: sum(rows, 'visitors'), pageviews: sum(rows, 'pageviews') })),
    pages: ranked(pages, 'requestPath', 8), countries: ranked(month, 'country', 6), sources: ranked(referrers, 'referrerHostname', 6),
  };
}

async function sendMonthlyEmail(m: Month) {
  const key = env('RESEND_API_KEY'), from = env('OTP_FROM_EMAIL'), to = env('VISITORS_REPORT_EMAIL');
  if (!key || !from || !to) return false;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: to.split(',').map((x) => x.trim()).filter(Boolean), subject: `Monthly website visitors, ${m.name}: ${m.visitors}`, html: monthlyHtml(m), text: monthlyText(m) }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Monthly email failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
  return true;
}

async function sendReportEmail(r: Report) {
  const key = env('RESEND_API_KEY'), from = env('OTP_FROM_EMAIL'), to = env('VISITORS_REPORT_EMAIL');
  if (!key || !from || !to) return false;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: to.split(',').map((x) => x.trim()).filter(Boolean), subject: `Website visitors ${r.day}: ${r.visitors} ${arrow(r.visitors, r.prevVisitors)}`, html: emailHtml(r), text: emailText(r) }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Email failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
  return true;
}

export const GET: APIRoute = async ({ request, url }) => {
  // Vercel cron sends "Authorization: Bearer <CRON_SECRET>" when CRON_SECRET is set.
  const secret = env('CRON_SECRET');
  const ok = secret ? request.headers.get('authorization') === `Bearer ${secret}` : (request.headers.get('user-agent') ?? '').startsWith('vercel-cron');
  if (!ok) return json({ error: 'forbidden' }, 403);
  if (!env('VERCEL_ANALYTICS_TOKEN')) return json({ error: 'VERCEL_ANALYTICS_TOKEN is not set' }, 503);

  // Weekly PDF: every Monday (India time) with the daily run, or on demand with ?weekly=1.
  const forceWeekly = Boolean(url.searchParams.get('weekly'));
  const isMonday = new Date(Date.now() + 5.5 * 3600_000).getUTCDay() === 1;
  if (forceWeekly && url.searchParams.get('preview')) {
    try { return new Response(await weeklyPdf(await buildWeek(), pdfFonts()), { headers: { 'content-type': 'application/pdf' } }); } catch (err) { console.error(err); return json({ error: 'analytics_failed' }, 502); }
  }
  let weekly: boolean | undefined;
  if ((isMonday || forceWeekly) && !url.searchParams.get('preview')) weekly = await buildWeek().then(sendWeeklyEmail).catch((err) => { console.error(err); return false; });
  if (forceWeekly) return json({ ok: weekly === true, weekly });

  // Monthly email: on the 1st (India time) with the daily run, or on demand with ?monthly=1.
  const forceMonthly = Boolean(url.searchParams.get('monthly'));
  const isFirst = new Date(Date.now() + 5.5 * 3600_000).getUTCDate() === 1;
  if (forceMonthly && url.searchParams.get('preview')) {
    try { return new Response(monthlyHtml(await buildMonth()), { headers: { 'content-type': 'text/html; charset=utf-8' } }); } catch (err) { console.error(err); return json({ error: 'analytics_failed' }, 502); }
  }
  let monthly: boolean | undefined;
  if ((isFirst || forceMonthly) && !url.searchParams.get('preview')) monthly = await buildMonth().then(sendMonthlyEmail).catch((err) => { console.error(err); return false; });
  if (forceMonthly) return json({ ok: monthly === true, monthly });

  let report: Awaited<ReturnType<typeof buildReport>>;
  try { report = await buildReport(); } catch (err) { console.error(err); return json({ error: 'analytics_failed' }, 502); }
  if (url.searchParams.get('preview')) return url.searchParams.get('html') ? new Response(emailHtml(report), { headers: { 'content-type': 'text/html; charset=utf-8' } }) : json({ ...report, whatsapp: whatsappParams(report) });

  // Email and WhatsApp are independent: one failing does not stop the other.
  const emailed = await sendReportEmail(report).catch((err) => { console.error(err); return false; });
  const cfg = whatsappConfig();
  if (!cfg) return emailed ? json({ ok: true, emailed, whatsapp: false, report }) : json({ error: 'whatsapp_not_configured', report }, 503);
  const tpl = env('WHATSAPP_VISITORS_TEMPLATE');
  const p = whatsappParams(report);
  const lead = {
    name: `DAILY WEBSITE VISITORS (not a payment), ${report.day}`,
    phone: `Visitors: ${p[1]}`,
    email: `Page views: ${p[2]}`,
    item: `Top pages: ${p[4]}`,
    amount: `Last 7 days: ${p[3]}`,
    reason: `Countries: ${report.countries}. Came from: ${report.sources}. ${compare(report.visitors, report.prevVisitors)}`.slice(0, 200),
  };
  try {
    // If the visitors template is not approved yet (or was rejected), fall back to the alerts template.
    if (tpl) await sendLeadWhatsApp(cfg, lead, 'qatechlabs.com daily visitors', { name: tpl, params: p }).catch((err) => { console.error(err); return sendLeadWhatsApp(cfg, lead, 'qatechlabs.com daily visitors'); });
    else await sendLeadWhatsApp(cfg, lead, 'qatechlabs.com daily visitors');
  } catch (err) {
    console.error(err);
    return emailed ? json({ ok: true, emailed, whatsapp: false, report }) : json({ error: 'send_failed', report }, 502);
  }
  return json({ ok: true, emailed, whatsapp: true, weekly, monthly, report });
};
