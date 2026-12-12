import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, spark, whatsappParams, emailHtml, type Report } from '../src/lib/visitors-report.ts';

const r: Report = {
  day: 'Fri, 11 Dec', visitors: 24, pageviews: 80, prevVisitors: 18, prevPageviews: 85, weekVisitors: 118,
  days: [['Sat', 12], ['Sun', 15], ['Mon', 20], ['Tue', 28], ['Wed', 14], ['Thu', 18], ['Fri', 24]].map(([label, v]) => ({ label: label as string, visitors: v as number, pageviews: 0 })),
  pages: '/courses (12), / (9)', countries: 'IN (17), PL (3)', sources: 'chatgpt.com (5)',
};

test('comparison says more, fewer or same, with the percentage when there is a base', () => {
  assert.equal(compare(24, 18), '6 more than the day before (18), up 33%');
  assert.equal(compare(80, 85), '5 fewer than the day before (85), down 6%');
  assert.equal(compare(7, 7), 'same as the day before (7)');
  assert.equal(compare(3, 0), '3 more than the day before (0)');
});

test('spark graph has one bar per day and the busiest day is the tallest', () => {
  const s = spark(r.days.map((d) => d.visitors));
  assert.equal([...s].length, 7);
  assert.equal([...s][3], '█');
  assert.equal(spark([0, 0]), '▁▁');
});

test('WhatsApp variables: six, single line, within the 200 character limit', () => {
  const p = whatsappParams(r);
  assert.equal(p.length, 6);
  for (const x of p) { assert.ok(!/\n/.test(x)); assert.ok(x.length <= 200, x); }
  assert.match(p[1], /^24 ▲ 6 more/);
  assert.match(p[2], /^80 ▼ 5 fewer/);
});

test('email escapes page paths and marks the reported day', () => {
  const html = emailHtml({ ...r, pages: '/<script> (1)' });
  assert.ok(html.includes('/&lt;script&gt; (1)'));
  assert.ok(html.includes('#3cc596'));
});

test('weekly PDF builds and is a PDF, even with empty lists and odd characters', async () => {
  const { weeklyPdf, change } = await import('../src/lib/visitors-weekly.ts');
  const d = (label: string, visitors: number) => ({ label, date: '1 Dec', visitors, pageviews: visitors * 3 });
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((l, i) => d(l, i * 4));
  const pdf = await weeklyPdf({ range: 'Mon 1 Dec to Sun 7 Dec 2026', days, prevDays: days.map((x) => ({ ...x, visitors: 0 })), visitors: 80, prevVisitors: 0, pageviews: 240, prevPageviews: 300, pages: [{ name: '/कोर्स/▲', visitors: 3 }], countries: [], sources: [] });
  assert.equal(Buffer.from(pdf.slice(0, 5)).toString(), '%PDF-');
  assert.equal(change(118, 96), '22 more than the week before (up 23%)');
  assert.equal(change(5, 5), 'same as the week before');
});
