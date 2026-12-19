/**
 * Wording and chart for the monthly visitors email. Pure functions, no network.
 * Visitors are counted per day (each person once a day), so a month's figure is its days added up.
 */
export type MonthDay = { date: number; visitors: number; pageviews: number };
export type Ranked = { name: string; visitors: number };
export type Month = {
  name: string; prevName: string;           // "November 2026", "October 2026"
  visitors: number; prevVisitors: number; pageviews: number; prevPageviews: number;
  days: MonthDay[];                         // one per day of the month, in order
  pages: Ranked[]; countries: Ranked[]; sources: Ranked[];
};

/** "40 more than October 2026 (310), up 13%" / "same as October 2026 (310)". */
export function against(now: number, before: number, prevName: string) {
  const d = now - before;
  if (d === 0) return `same as ${prevName} (${before})`;
  const pct = before > 0 ? `, ${d > 0 ? 'up' : 'down'} ${Math.round((Math.abs(d) / before) * 100)}%` : '';
  return `${Math.abs(d)} ${d > 0 ? 'more' : 'fewer'} than ${prevName} (${before})${pct}`;
}

/** [first month start, this month start, previous month start] in ms, for the India calendar month that just ended. */
export function monthBounds(now = Date.now()) {
  const ist = new Date(now + 5.5 * 3600_000), y = ist.getUTCFullYear(), m = ist.getUTCMonth();
  const start = (yy: number, mm: number) => Date.UTC(yy, mm, 1) - 5.5 * 3600_000; // Date.UTC rolls months over
  return { prevStart: start(y, m - 2), start: start(y, m - 1), end: start(y, m) };
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function monthlyText(m: Month) {
  const list = (rows: Ranked[]) => rows.map((r) => `${r.name} (${r.visitors})`).join(', ') || '-';
  const busiest = m.days.reduce((a, d) => (d.visitors > a.visitors ? d : a), m.days[0]);
  return `Monthly website visitors, ${m.name}\n\nVisitors: ${m.visitors} (${against(m.visitors, m.prevVisitors, m.prevName)})\nPages opened: ${m.pageviews} (${against(m.pageviews, m.prevPageviews, m.prevName)})\nAverage a day: ${Math.round(m.visitors / Math.max(m.days.length, 1))}\nBusiest day: ${busiest ? `${busiest.date} (${busiest.visitors} visitors)` : '-'}\nTop pages: ${list(m.pages)}\nCountries: ${list(m.countries)}\nCame from: ${list(m.sources)}\n\nVisitors counts each person once a day; someone who returns on another day is counted again that day.`;
}

export function monthlyHtml(m: Month) {
  const max = Math.max(...m.days.map((d) => d.visitors), 1);
  const tone = (now: number, before: number) => (now > before ? '#1f9d6f' : now < before ? '#c2410c' : '#555');
  const bars = m.days.map((d) => `<td valign="bottom" align="center" style="padding:0 1px;font:10px Arial,sans-serif;color:#666"><div style="width:13px;height:${Math.max(2, Math.round((d.visitors / max) * 110))}px;border-radius:3px 3px 0 0;background:#3cc596" title="${d.visitors}"></div><div style="margin-top:4px">${d.date % 5 === 0 || d.date === 1 ? d.date : '&nbsp;'}</div></td>`).join('');
  const stat = (name: string, now: number, before: number) =>
    `<td style="padding:14px 18px;border:1px solid #e5e5e5;border-radius:10px;font:14px Arial,sans-serif;color:#555">${name}<div style="font:700 30px Arial,sans-serif;color:#111;margin:4px 0">${now}</div><span style="color:${tone(now, before)}">${esc(against(now, before, m.prevName))}</span></td>`;
  const line = (k: string, rows: Ranked[]) => `<tr><td style="padding:6px 14px 6px 0;color:#666;white-space:nowrap" valign="top">${k}</td><td style="padding:6px 0;color:#111">${esc(rows.map((r) => `${r.name} (${r.visitors})`).join(', ') || '-')}</td></tr>`;
  const busiest = m.days.reduce((a, d) => (d.visitors > a.visitors ? d : a), m.days[0]);
  return `<div style="max-width:600px;margin:0 auto;font:15px Arial,sans-serif;color:#111">
<h1 style="font:700 20px Arial,sans-serif;margin:0 0 4px">Monthly website visitors, ${esc(m.name)}</h1>
<p style="margin:0 0 18px;color:#666">www.qatechlabs.com, compared with ${esc(m.prevName)}.</p>
<table role="presentation" cellspacing="8" cellpadding="0" style="width:100%;border-collapse:separate"><tr>${stat('Visitors', m.visitors, m.prevVisitors)}${stat('Pages opened', m.pageviews, m.prevPageviews)}</tr></table>
<p style="margin:14px 0 0;color:#444">About ${Math.round(m.visitors / Math.max(m.days.length, 1))} visitors a day.${busiest ? ` Busiest day: ${busiest.date} with ${busiest.visitors}.` : ''}</p>
<h2 style="font:700 15px Arial,sans-serif;margin:24px 0 10px">Visitors per day</h2>
<table role="presentation" cellspacing="0" cellpadding="0"><tr>${bars}</tr></table>
<table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:20px;font:14px Arial,sans-serif">${line('Top pages', m.pages)}${line('Countries', m.countries)}${line('Came from', m.sources)}</table>
<p style="margin:16px 0 0;color:#666;font-size:13px">Visitors counts each person once a day, however many times they come back that day. Someone who returns on another day is counted again that day, so the month is its days added up.</p>
</div>`;
}
