import { test } from 'node:test';
import assert from 'node:assert/strict';
import { against, monthBounds, monthlyHtml, monthlyText, type Month } from '../src/lib/visitors-monthly.ts';

test('month bounds are the India calendar month that just ended and the one before', () => {
  // 1 Jan 2027, 09:00 IST
  const b = monthBounds(Date.parse('2027-01-01T09:00:00+05:30'));
  assert.equal(new Date(b.start).toISOString(), '2026-11-30T18:30:00.000Z'); // 1 Dec 00:00 IST
  assert.equal(new Date(b.end).toISOString(), '2026-12-31T18:30:00.000Z');   // 1 Jan 00:00 IST
  assert.equal(new Date(b.prevStart).toISOString(), '2026-10-31T18:30:00.000Z'); // 1 Nov 00:00 IST
  assert.equal((b.end - b.start) / 86400_000, 31);
  // Just after midnight IST on the 1st is still the previous UTC day.
  assert.equal(monthBounds(Date.parse('2027-03-01T00:10:00+05:30')).end, Date.parse('2027-03-01T00:00:00+05:30'));
});

test('comparison names the earlier month', () => {
  assert.equal(against(350, 310, 'November 2026'), '40 more than November 2026 (310), up 13%');
  assert.equal(against(10, 10, 'November 2026'), 'same as November 2026 (10)');
  assert.equal(against(5, 0, 'November 2026'), '5 more than November 2026 (0)');
});

test('monthly email has a bar per day and the totals', () => {
  const m: Month = { name: 'December 2026', prevName: 'November 2026', visitors: 500, prevVisitors: 0, pageviews: 1500, prevPageviews: 0,
    days: Array.from({ length: 31 }, (_, i) => ({ date: i + 1, visitors: i === 9 ? 40 : 15, pageviews: 30 })),
    pages: [{ name: '/courses', visitors: 120 }], countries: [{ name: 'IN', visitors: 300 }], sources: [{ name: 'google.com', visitors: 60 }] };
  const html = monthlyHtml(m);
  assert.equal(html.match(/border-radius:3px 3px 0 0/g)?.length, 31);
  assert.match(html, /Busiest day: 10 with 40/);
  assert.match(monthlyText(m), /Visitors: 500 \(500 more than November 2026 \(0\)\)/);
});
