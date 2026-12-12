/**
 * Weekly visitors report as a PDF (A4, one page), emailed every Monday. Pure: takes numbers, returns bytes.
 * Uses the PDF's built-in Helvetica, so text is limited to Latin characters; anything else is replaced.
 */
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import type { Day } from './visitors-report';

export type Ranked = { name: string; visitors: number };
export type Week = {
  range: string;            // "Sat 5 Dec to Fri 11 Dec 2026"
  days: (Day & { date: string })[]; // 7 days, oldest first; date like "5 Dec"
  prevDays: Day[];          // the 7 days before those
  visitors: number; prevVisitors: number;   // different visitors in the week
  pageviews: number; prevPageviews: number;
  pages: Ranked[]; countries: Ranked[]; sources: Ranked[];
};

export const change = (now: number, before: number) => {
  const d = now - before;
  if (d === 0) return 'same as the week before';
  const pct = before > 0 ? ` (${d > 0 ? 'up' : 'down'} ${Math.round((Math.abs(d) / before) * 100)}%)` : '';
  return `${Math.abs(d)} ${d > 0 ? 'more' : 'fewer'} than the week before${pct}`;
};
const latin = (s: string) => s.replace(/[^\x20-\x7E\xA0-\xFF]/g, '?');

export async function weeklyPdf(w: Week): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`QA Tech Labs website visitors, ${w.range}`);
  const page: PDFPage = doc.addPage([595, 842]);
  const reg = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.07, 0.07, 0.07), mute = rgb(0.42, 0.42, 0.42), line = rgb(0.88, 0.88, 0.88);
  const green = rgb(0.235, 0.773, 0.588), violet = rgb(0.56, 0.46, 0.95), up = rgb(0.1, 0.55, 0.38), down = rgb(0.76, 0.25, 0.05);
  const M = 44, W = 595 - M * 2;
  const text = (s: string, x: number, y: number, size = 10, font: PDFFont = reg, color = ink) => page.drawText(latin(s), { x, y, size, font, color });
  const right = (s: string, x: number, y: number, size = 10, font: PDFFont = reg, color = ink) => text(s, x - font.widthOfTextAtSize(latin(s), size), y, size, font, color);
  const fit = (s: string, max: number, size: number, font: PDFFont = reg) => { let t = latin(s); while (t.length > 4 && font.widthOfTextAtSize(t, size) > max) t = t.slice(0, -2); return t === latin(s) ? t : `${t.slice(0, -1)}...`; };
  const short = (a: number, b: number) => change(a, b).replace(' than the week before (', ', ').replace(')', '').replace(' than the week before', ' than last week');
  const tone = (a: number, b: number) => (a > b ? up : a < b ? down : mute);

  // Heading
  let y = 842 - 54;
  text('QA Tech Labs', M, y, 10, bold, violet);
  text('Website visitors, weekly report', M, y - 24, 20, bold);
  text(`${w.range}. www.qatechlabs.com, days counted in India time.`, M, y - 42, 10, reg, mute);
  y -= 66;

  // Four figures
  const busiest = w.days.reduce((a, d) => (d.visitors > a.visitors ? d : a), w.days[0]);
  const dailyTotal = w.days.reduce((a, d) => a + d.visitors, 0);
  const tiles: [string, string, string, ReturnType<typeof rgb>][] = [
    ['Visitors', String(w.visitors), short(w.visitors, w.prevVisitors), tone(w.visitors, w.prevVisitors)],
    ['Page views', String(w.pageviews), short(w.pageviews, w.prevPageviews), tone(w.pageviews, w.prevPageviews)],
    ['Average per day', String(Math.round(dailyTotal / 7)), 'visitors a day', mute],
    ['Busiest day', `${busiest.label} ${busiest.date}`, `${busiest.visitors} visitors`, mute],
  ];
  const tw = (W - 3 * 10) / 4;
  tiles.forEach(([k, v, sub, c], i) => {
    const x = M + i * (tw + 10);
    page.drawRectangle({ x, y: y - 62, width: tw, height: 62, borderColor: line, borderWidth: 1 });
    text(k, x + 10, y - 16, 9, reg, mute);
    text(fit(v, tw - 20, 17, bold), x + 10, y - 38, 17, bold);
    text(fit(sub, tw - 16, 7.5), x + 10, y - 52, 7.5, reg, c);
  });
  y -= 92;

  // Chart: this week (green) beside the week before (light violet)
  text('Visitors per day', M, y, 12, bold);
  page.drawRectangle({ x: M + W - 190, y: y, width: 8, height: 8, color: green }); text('This week', M + W - 178, y, 9, reg, mute);
  page.drawRectangle({ x: M + W - 110, y: y, width: 8, height: 8, color: rgb(0.85, 0.82, 0.98) }); text('The week before', M + W - 98, y, 9, reg, mute);
  const ch = 130, base = y - 26 - ch, max = Math.max(...w.days.map((d) => d.visitors), ...w.prevDays.map((d) => d.visitors), 1), slot = W / 7;
  page.drawLine({ start: { x: M, y: base }, end: { x: M + W, y: base }, color: line, thickness: 1 });
  w.days.forEach((d, i) => {
    const x = M + i * slot + slot / 2, h = (d.visitors / max) * ch, ph = ((w.prevDays[i]?.visitors ?? 0) / max) * ch;
    page.drawRectangle({ x: x - 24, y: base, width: 22, height: Math.max(ph, 1), color: rgb(0.85, 0.82, 0.98) });
    page.drawRectangle({ x: x + 2, y: base, width: 22, height: Math.max(h, 1), color: green });
    const n = String(d.visitors); text(n, x + 13 - bold.widthOfTextAtSize(n, 9) / 2, base + h + 4, 9, bold);
    const p = String(w.prevDays[i]?.visitors ?? 0); text(p, x - 13 - reg.widthOfTextAtSize(p, 8) / 2, base + ph + 4, 8, reg, mute);
    const l = `${d.label} ${d.date}`; text(l, x - reg.widthOfTextAtSize(l, 8.5) / 2, base - 13, 8.5, reg, mute);
  });
  y = base - 40;

  // Day by day table
  text('Day by day', M, y, 12, bold); y -= 18;
  const cols = [M, M + 150, M + 250, M + 350];
  ['Day', 'Visitors', 'Page views', 'Against the same day a week before'].forEach((h, i) => text(h, cols[i], y, 8.5, bold, mute));
  y -= 6; page.drawLine({ start: { x: M, y }, end: { x: M + W, y }, color: line, thickness: 1 });
  w.days.forEach((d, i) => {
    y -= 15; const b = w.prevDays[i]?.visitors ?? 0, diff = d.visitors - b;
    text(`${d.label} ${d.date}`, cols[0], y, 9.5);
    text(String(d.visitors), cols[1], y, 9.5, bold); text(String(d.pageviews), cols[2], y, 9.5);
    text(diff === 0 ? `same (${b})` : `${Math.abs(diff)} ${diff > 0 ? 'more' : 'fewer'} (was ${b})`, cols[3], y, 9.5, reg, tone(d.visitors, b));
  });
  y -= 34;

  // Three ranked lists
  const lw = (W - 2 * 18) / 3;
  ([['Top pages', w.pages], ['Countries', w.countries], ['Where visitors came from', w.sources]] as [string, Ranked[]][]).forEach(([title, rows], i) => {
    const x = M + i * (lw + 18); let yy = y;
    text(title, x, yy, 12, bold); yy -= 8;
    page.drawLine({ start: { x, y: yy }, end: { x: x + lw, y: yy }, color: line, thickness: 1 });
    if (!rows.length) text('Nothing recorded', x, yy - 15, 9.5, reg, mute);
    const top = Math.max(...rows.map((r) => r.visitors), 1);
    rows.slice(0, 10).forEach((r) => {
      yy -= 17;
      page.drawRectangle({ x, y: yy - 4, width: Math.max(2, (r.visitors / top) * lw), height: 14, color: rgb(0.93, 0.98, 0.96) });
      text(fit(r.name, lw - 34, 9.5), x + 4, yy, 9.5); right(String(r.visitors), x + lw - 4, yy, 9.5, bold);
    });
  });

  text('Source: Vercel Web Analytics. A visitor is counted once per day; the weekly figure counts each person once in the week.', M, 34, 7.5, reg, mute);
  return doc.save();
}
