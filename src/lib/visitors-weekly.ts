/**
 * Weekly visitors report as a PDF (A4, one page), emailed every Monday. Pure: takes numbers, returns bytes.
 * Drawn in the site's own look: black page, soft green and violet, Bricolage Grotesque + Geist.
 * Pass the font files in `fonts`; without them it falls back to the PDF's built-in Helvetica.
 */
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage, type RGB } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import type { Day } from './visitors-report';

export type Ranked = { name: string; visitors: number };
export type Week = {
  range: string;            // "Mon 7 Dec to Sun 13 Dec 2026"
  days: (Day & { date: string })[]; // 7 days, oldest first; date like "7 Dec"
  prevDays: Day[];          // the 7 days before those
  visitors: number; prevVisitors: number;   // daily visitors added up (a person who returns on another day counts once per day)
  pageviews: number; prevPageviews: number;
  pages: Ranked[]; countries: Ranked[]; sources: Ranked[];
};
export type Fonts = { display?: Uint8Array; regular?: Uint8Array; bold?: Uint8Array };

export const change = (now: number, before: number) => {
  const d = now - before;
  if (d === 0) return 'same as the week before';
  const pct = before > 0 ? ` (${d > 0 ? 'up' : 'down'} ${Math.round((Math.abs(d) / before) * 100)}%)` : '';
  return `${Math.abs(d)} ${d > 0 ? 'more' : 'fewer'} than the week before${pct}`;
};
const pctOf = (now: number, before: number) => (before > 0 ? Math.round((Math.abs(now - before) / before) * 100) : null);
const latin = (s: string) => s.replace(/[^\x20-\x7E\xA0-\xFF]/g, '?');
const DAY: Record<string, string> = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
const country = (code: string) => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code; } catch { return code; } };

/** The one-sentence reading of the week shown under the headline number. */
export function headline(w: Week) {
  const p = pctOf(w.visitors, w.prevVisitors), busiest = w.days.reduce((a, d) => (d.visitors > a.visitors ? d : a), w.days[0]);
  const trend = w.visitors === w.prevVisitors ? 'Visitors held steady against the week before.'
    : p === null ? `Visitors went from ${w.prevVisitors} to ${w.visitors}.`
    : `Visitors ${w.visitors > w.prevVisitors ? 'rose' : 'fell'} ${p}% against the week before.`;
  const src = w.sources[0] ? ` ${w.sources[0].name} sent the most people (${w.sources[0].visitors}).` : '';
  return `${trend} ${DAY[busiest.label] ?? busiest.label} was the busiest day with ${busiest.visitors}.${src}`;
}

const hex = (h: string) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const mix = (a: RGB, b: RGB, t: number) => rgb(a.red + (b.red - a.red) * t, a.green + (b.green - a.green) * t, a.blue + (b.blue - a.blue) * t);

export async function weeklyPdf(w: Week, fonts: Fonts = {}): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle(`QA Tech Labs website visitors, ${w.range}`);
  const PW = 595, PH = 842, M = 36, W = PW - M * 2;
  const page: PDFPage = doc.addPage([PW, PH]);
  const helv = await doc.embedFont(StandardFonts.Helvetica), helvB = await doc.embedFont(StandardFonts.HelveticaBold);
  const emb = async (b: Uint8Array | undefined, fb: PDFFont) => { if (!b) return fb; try { return await doc.embedFont(b, { subset: true }); } catch { return fb; } };
  const reg = await emb(fonts.regular, helv), bold = await emb(fonts.bold, helvB), disp = await emb(fonts.display, helvB);

  const bg = hex('#000000'), card = hex('#0b0c0b'), edge = hex('#202320'), ink = hex('#eceee9'), mute = hex('#8f948e'), dim = hex('#5c605b');
  const green = hex('#3cc596'), violet = hex('#8f76f2'), greenL = hex('#a6ecc9'), violetL = hex('#bcaef8');

  // Drawing helpers. `top` is always the distance from the top edge, like on a web page.
  const text = (s: string, x: number, top: number, size = 10, font: PDFFont = reg, color: RGB = ink) => page.drawText(latin(s), { x, y: PH - top - size * 0.8, size, font, color });
  const width = (s: string, size: number, font: PDFFont = reg) => font.widthOfTextAtSize(latin(s), size);
  const right = (s: string, x: number, top: number, size = 10, font: PDFFont = reg, color: RGB = ink) => text(s, x - width(s, size, font), top, size, font, color);
  const centre = (s: string, x: number, top: number, size = 10, font: PDFFont = reg, color: RGB = ink) => text(s, x - width(s, size, font) / 2, top, size, font, color);
  const fit = (s: string, max: number, size: number, font: PDFFont = reg) => { let t = latin(s); if (width(t, size, font) <= max) return t; while (t.length > 4 && width(`${t}...`, size, font) > max) t = t.slice(0, -1); return `${t}...`; };
  const rr = (x: number, top: number, w2: number, h: number, r: number, o: { color?: RGB; borderColor?: RGB; opacity?: number }) => {
    r = Math.max(0, Math.min(r, w2 / 2, h / 2));
    page.drawSvgPath(`M${r} 0H${w2 - r}Q${w2} 0 ${w2} ${r}V${h - r}Q${w2} ${h} ${w2 - r} ${h}H${r}Q0 ${h} 0 ${h - r}V${r}Q0 0 ${r} 0Z`, { x, y: PH - top, color: o.color, borderColor: o.borderColor, borderWidth: o.borderColor ? 0.8 : 0, opacity: o.opacity });
  };
  const hbar = (x: number, top: number, w2: number, h: number) => { const n = Math.max(1, Math.round(w2 / 3)); for (let i = 0; i < n; i++) page.drawRectangle({ x: x + (i * w2) / n, y: PH - top - h, width: w2 / n + 0.4, height: h, color: mix(green, violet, n === 1 ? 0 : i / (n - 1)) }); };
  const wrap = (s: string, max: number, size: number, font: PDFFont) => { const out: string[] = []; let cur = ''; for (const word of latin(s).split(' ')) { const t = cur ? `${cur} ${word}` : word; if (width(t, size, font) > max && cur) { out.push(cur); cur = word; } else cur = t; } if (cur) out.push(cur); return out; };
  const delta = (x: number, top: number, now: number, before: number, size = 9) => { // small arrow + words, green when up, violet when down
    const up = now > before, same = now === before, c = same ? mute : up ? greenL : violetL, p = pctOf(now, before);
    if (!same) page.drawSvgPath(up ? 'M0 6L4 0L8 6Z' : 'M0 0L8 0L4 6Z', { x, y: PH - top - size * 0.12, color: c, scale: size / 9 });
    const label = same ? 'Same as the week before' : `${p === null ? Math.abs(now - before) : `${p}%`} ${up ? 'up' : 'down'} on the week before (${before})`;
    text(label, x + (same ? 0 : size * 1.15), top, size, reg, c);
  };

  page.drawRectangle({ x: 0, y: 0, width: PW, height: PH, color: bg });

  // ---- Masthead: the ribbon mark, the name, and what this is
  const s = 0.046;
  ([['M297 33a272 272 0 1 0 0 544a272 272 0 1 0 0-544ZM297 152a148 148 0 1 1 0 296a148 148 0 1 1 0-296Z', '#35c592'],
    ['M700 216C726 128 802 122 844 196L1012 552C1016 560 1012 564 1004 564L892 566C866 566 852 552 842 532L700 240Z', '#5137ad'],
    ['M438 424L628 96C650 54 680 38 708 38C742 38 768 56 786 92L884 288C856 214 812 152 764 150C738 150 718 176 704 208L578 444Z', '#59a1b9'],
    ['M286 350C340 380 410 398 470 388C500 382 530 374 560 362C640 330 720 322 800 336C870 350 920 384 950 432C920 430 860 436 800 440C792 434 786 432 776 432L604 432C576 476 552 516 528 540C500 562 458 562 424 550C366 514 312 440 286 350Z', '#8a6ff0'],
  ] as [string, string][]).forEach(([d, c]) => page.drawSvgPath(d, { x: M, y: PH - 30, scale: s, color: hex(c), ...(d.startsWith('M297') ? {} : {}) }));
  const lx = M + 1040 * s + 4;
  text('Tech', lx, 33, 22, bold); text('Labs', lx + width('Tech', 22, bold) + 0.5, 33, 22, reg);
  right('Weekly visitors report', M + W, 32, 10, bold, greenL);
  right(w.range, M + W, 46, 9.5, reg, mute);

  // ---- Headline number and the reading of the week
  const big = String(w.visitors);
  text(big, M - 2, 84, 84, disp);
  const bx = M + width(big, 84, disp) + 14;
  text('visitors this week', bx, 104, 15, bold);
  delta(bx, 126, w.visitors, w.prevVisitors, 10);
  wrap(headline(w), W - 250, 11.5, reg).slice(0, 3).forEach((l, i) => text(l, M, 172 + i * 16, 11.5, reg, mute));

  // Three figures on the right
  const busiest = w.days.reduce((a, d) => (d.visitors > a.visitors ? d : a), w.days[0]);
  const perDay = Math.round(w.days.reduce((a, d) => a + d.visitors, 0) / 7);
  const fx = M + W - 222;
  ([['Page views', String(w.pageviews), null], ['Average a day', String(perDay), 'visitors'], ['Busiest day', DAY[busiest.label] ?? busiest.label, `${busiest.date}, ${busiest.visitors} visitors`]] as [string, string, string | null][]).forEach(([k, v, sub], i) => {
    const top = 84 + i * 46;
    rr(fx, top, 222, 40, 10, { color: card, borderColor: edge });
    text(k, fx + 12, top + 14, 9, reg, mute);
    right(fit(v, 110, 17, disp), fx + 210, top + (sub || i === 0 ? 7 : 11), 17, disp);
    if (i === 0) { const up = w.pageviews >= w.prevPageviews, p = pctOf(w.pageviews, w.prevPageviews); right(w.pageviews === w.prevPageviews ? 'same as last week' : `${p === null ? '' : `${p}% `}${up ? 'up' : 'down'}, was ${w.prevPageviews}`, fx + 210, top + 27, 7.5, reg, w.pageviews === w.prevPageviews ? mute : up ? greenL : violetL); }
    else if (sub) right(sub, fx + 210, top + 27, 7.5, reg, mute);
  });

  // ---- Chart card: this week's bars, with the week before as a line over them
  const cTop = 234, cH = 236;
  rr(M, cTop, W, cH, 14, { color: card, borderColor: edge });
  text('Visitors per day', M + 16, cTop + 16, 13, bold);
  const lg = M + W - 16;
  right('The week before', lg, cTop + 18, 8.5, reg, mute); const l2 = lg - width('The week before', 8.5) - 8;
  page.drawLine({ start: { x: l2 - 14, y: PH - cTop - 22 }, end: { x: l2, y: PH - cTop - 22 }, color: mute, thickness: 1.2, dashArray: [2.5, 2.5] }); page.drawCircle({ x: l2 - 7, y: PH - cTop - 22, size: 2.2, color: ink });
  right('This week', l2 - 26, cTop + 18, 8.5, reg, mute); hbar(l2 - 26 - width('This week', 8.5) - 16, cTop + 18, 10, 8);
  const pTop = cTop + 54, pH = 134, pL = M + 38, pW = W - 54, base = pTop + pH;
  const peak = Math.max(...w.days.map((d) => d.visitors), ...w.prevDays.map((d) => d.visitors), 1);
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000].find((n) => peak / n <= 4) ?? Math.ceil(peak / 4), top = Math.ceil(peak / step) * step;
  for (let v = 0; v <= top; v += step) { const yy = base - (v / top) * pH; page.drawLine({ start: { x: pL, y: PH - yy }, end: { x: pL + pW, y: PH - yy }, color: v === 0 ? edge : hex('#151715'), thickness: 0.8 }); right(String(v), pL - 8, yy - 3.5, 8, reg, dim); }
  const slot = pW / 7, bw = Math.min(40, slot * 0.52);
  const pts = w.days.map((d, i) => {
    const cx = pL + slot * i + slot / 2, h = Math.max(2, (d.visitors / top) * pH), x = cx - bw / 2, isTop = d === busiest;
    const slices = Math.max(1, Math.round(h / 2)), tint = (c: RGB) => (isTop ? c : mix(c, card, 0.22)); // the busiest day is drawn at full strength
    for (let k = 0; k < slices; k++) { const y0 = (k * h) / slices; page.drawRectangle({ x, y: PH - base + y0, width: bw, height: h / slices + 0.4, color: tint(mix(green, violet, Math.min(1, (y0 / pH) * 1.15))) }); }
    rr(x, base - h - 3, bw, 6, 3, { color: tint(mix(green, violet, Math.min(1, (h / pH) * 1.15))) }); // rounded cap
    centre(String(d.visitors), cx, base - h - 19, 11, disp, isTop ? greenL : ink);
    centre(d.label, cx, base + 9, 9.5, bold, isTop ? ink : mute); centre(d.date, cx, base + 22, 8, reg, dim);
    return { cx, y: base - ((w.prevDays[i]?.visitors ?? 0) / top) * pH };
  });
  pts.forEach((p, i) => { if (i) page.drawLine({ start: { x: pts[i - 1].cx, y: PH - pts[i - 1].y }, end: { x: p.cx, y: PH - p.y }, color: mute, thickness: 1.2, dashArray: [2.5, 2.5] }); });
  pts.forEach((p) => { page.drawCircle({ x: p.cx, y: PH - p.y, size: 3.4, color: bg }); page.drawCircle({ x: p.cx, y: PH - p.y, size: 2.3, color: ink }); });

  // ---- Day strip: each day against the same day a week before
  const dTop = cTop + cH + 12, dW = (W - 6 * 6) / 7;
  w.days.forEach((d, i) => {
    const x = M + i * (dW + 6), b = w.prevDays[i]?.visitors ?? 0, diff = d.visitors - b, c = diff === 0 ? mute : diff > 0 ? greenL : violetL;
    rr(x, dTop, dW, 50, 9, { color: card, borderColor: edge });
    text(d.label, x + 9, dTop + 9, 8.5, bold, mute);
    right(`${d.pageviews} views`, x + dW - 8, dTop + 10, 7, reg, dim);
    if (diff !== 0) page.drawSvgPath(diff > 0 ? 'M0 5L3.5 0L7 5Z' : 'M0 0L7 0L3.5 5Z', { x: x + 9, y: PH - dTop - 29, color: c });
    text(diff === 0 ? 'no change' : `${Math.abs(diff)} ${diff > 0 ? 'more' : 'fewer'}`, x + (diff === 0 ? 9 : 19), dTop + 27, 9.5, bold, c);
    text(`than last ${d.label}`, x + 9, dTop + 39, 7, reg, dim);
  });

  // ---- Three ranked lists
  const rTop = dTop + 64, rH = PH - rTop - 44, lws = [(W - 20) * 0.4, (W - 20) * 0.3, (W - 20) * 0.3];
  ([['Top pages', w.pages, false], ['Countries', w.countries.map((c) => ({ ...c, name: country(c.name) })), true], ['Visitors came from', w.sources, true]] as [string, Ranked[], boolean][]).forEach(([title, rows, share], i) => {
    const lw = lws[i], x = M + lws.slice(0, i).reduce((a, b) => a + b + 10, 0); let t = rTop + 16;
    rr(x, rTop, lw, rH, 14, { color: card, borderColor: edge });
    text(title, x + 14, t, 12, bold); t += 26;
    if (!rows.length) text('Nothing recorded this week', x + 14, t, 9, reg, mute);
    const max = Math.max(...rows.map((r) => r.visitors), 1), total = rows.reduce((a, r) => a + r.visitors, 0) || 1;
    const n = Math.max(1, Math.min(rows.length, Math.floor((rH - 52) / 23)));
    rows.slice(0, n).forEach((r, k) => {
      text(fit(r.name, lw - 28 - (share ? 52 : 30), 9.5), x + 14, t, 9.5, reg, k === 0 ? ink : hex('#c9ccc6'));
      right(String(r.visitors), x + lw - 14, t - 0.5, 10, bold);
      if (share) right(`${Math.round((r.visitors / total) * 100)}%`, x + lw - 14 - 26, t + 0.5, 8, reg, dim);
      rr(x + 14, t + 13, lw - 28, 2.4, 1.2, { color: hex('#191b19') });
      hbar(x + 14, t + 13, Math.max(3, (r.visitors / max) * (lw - 28)), 2.4);
      t += 23;
    });
  });

  text('Source: Vercel Web Analytics for www.qatechlabs.com. Days are counted in India time. A person is counted once per day, and once in the weekly total.', M, PH - 28, 7, reg, dim);
  return doc.save();
}
