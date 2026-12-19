/**
 * Wording and graph for the daily visitors report (WhatsApp + email). Pure functions, no network.
 * `days` is the last 7 days, oldest first; the last entry is the day being reported.
 */
export type Day = { label: string; visitors: number; pageviews: number };
export type Report = {
  day: string; visitors: number; pageviews: number; prevVisitors: number; prevPageviews: number;
  weekVisitors: number; days: Day[]; pages: string; countries: string; sources: string;
};

/** "6 more than the day before (18), up 33%" / "same as the day before (18)". */
export function compare(now: number, before: number) {
  const d = now - before;
  if (d === 0) return `same as the day before (${before})`;
  const pct = before > 0 ? `, ${d > 0 ? 'up' : 'down'} ${Math.round((Math.abs(d) / before) * 100)}%` : '';
  return `${Math.abs(d)} ${d > 0 ? 'more' : 'fewer'} than the day before (${before})${pct}`;
}
export const arrow = (now: number, before: number) => (now > before ? '▲' : now < before ? '▼' : '■');

/** One block character per day, scaled to the busiest day. Fits inside a WhatsApp template variable. */
export function spark(values: number[]) {
  const bars = '▁▂▃▄▅▆▇█', max = Math.max(...values, 1);
  return values.map((v) => bars[Math.min(7, Math.round((v / max) * 7))]).join('');
}

/** Six body variables for the `daily_visitors` WhatsApp template, in order. */
export function whatsappParams(r: Report) {
  return [
    r.day,
    `${r.visitors} ${arrow(r.visitors, r.prevVisitors)} ${compare(r.visitors, r.prevVisitors)}`,
    `${r.pageviews} ${arrow(r.pageviews, r.prevPageviews)} ${compare(r.pageviews, r.prevPageviews)}`,
    `${spark(r.days.map((d) => d.visitors))} ${r.days.map((d) => `${d.label} ${d.visitors}`).join(', ')}. ${r.weekVisitors} in the week, each person counted once a day`,
    r.pages,
    `${r.countries}. Sites: ${r.sources}`,
  ];
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Email body with a 7-day bar chart built from table cells, so it shows in every mail app. */
export function emailHtml(r: Report) {
  const max = Math.max(...r.days.map((d) => d.visitors), 1);
  const tone = (now: number, before: number) => (now > before ? '#1f9d6f' : now < before ? '#c2410c' : '#555');
  const bars = r.days.map((d, i) => {
    const h = Math.max(4, Math.round((d.visitors / max) * 120)), last = i === r.days.length - 1;
    return `<td valign="bottom" align="center" style="padding:0 6px;font:13px Arial,sans-serif;color:#222"><div style="font-weight:${last ? 700 : 400}">${d.visitors}</div><div style="width:34px;height:${h}px;margin-top:4px;border-radius:5px 5px 0 0;background:${last ? '#3cc596' : '#cfc6f7'}"></div><div style="margin-top:6px;color:#666;font-size:12px">${esc(d.label)}</div></td>`;
  }).join('');
  const stat = (name: string, now: number, before: number) =>
    `<td style="padding:14px 18px;border:1px solid #e5e5e5;border-radius:10px;font:14px Arial,sans-serif;color:#555">${name}<div style="font:700 30px Arial,sans-serif;color:#111;margin:4px 0">${now}</div><span style="color:${tone(now, before)}">${arrow(now, before)} ${esc(compare(now, before))}</span></td>`;
  const line = (k: string, v: string) => `<tr><td style="padding:6px 14px 6px 0;color:#666;white-space:nowrap" valign="top">${k}</td><td style="padding:6px 0;color:#111">${esc(v)}</td></tr>`;
  return `<div style="max-width:560px;margin:0 auto;font:15px Arial,sans-serif;color:#111">
<h1 style="font:700 20px Arial,sans-serif;margin:0 0 4px">Website visitors, ${esc(r.day)}</h1>
<p style="margin:0 0 18px;color:#666">www.qatechlabs.com, midnight to midnight India time.</p>
<table role="presentation" cellspacing="8" cellpadding="0" style="width:100%;border-collapse:separate"><tr>${stat('Visitors', r.visitors, r.prevVisitors)}${stat('Pages opened', r.pageviews, r.prevPageviews)}</tr></table>
<h2 style="font:700 15px Arial,sans-serif;margin:24px 0 10px">Visitors per day, last 7 days</h2>
<table role="presentation" cellspacing="0" cellpadding="0"><tr>${bars}</tr></table>
<p style="margin:10px 0 0;color:#666;font-size:13px">Green is the day reported. ${r.weekVisitors} across the 7 days.</p>
<p style="margin:10px 0 0;color:#666;font-size:13px">Visitors counts each person once a day, however many times they come back or how many pages they open. Someone who returns on another day is counted again that day. Pages opened is every page view from all of them.</p>
<p style="margin:10px 0 0;color:#666;font-size:13px">Your own visits are counted until you switch each of your devices off: open <a href="https://www.qatechlabs.com/?notrack=1" style="color:#1f9d6f">www.qatechlabs.com/?notrack=1</a> once on every phone and laptop browser you use.</p>
<table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:20px;font:14px Arial,sans-serif">${line('Top pages', r.pages)}${line('Countries', r.countries)}${line('Came from', r.sources)}</table>
</div>`;
}

export function emailText(r: Report) {
  return `Website visitors, ${r.day}\n\nVisitors: ${r.visitors} (${compare(r.visitors, r.prevVisitors)})\nPages opened: ${r.pageviews} (${compare(r.pageviews, r.prevPageviews)})\nLast 7 days: ${r.days.map((d) => `${d.label} ${d.visitors}`).join(', ')}\nTop pages: ${r.pages}\nCountries: ${r.countries}\nCame from: ${r.sources}`;
}
