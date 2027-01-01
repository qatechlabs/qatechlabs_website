import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bundleQuote, courseQuote, openBatch, paidSeats } from '../src/lib/early-bird.ts';
import { batches, bundle, batchRules, earlyBirdRules } from '../src/config/site.ts';

const rules = { seats: 5, waitDays: 7, maxSize: 10 };
const b = { id: 'pw', course: 'c', title: 'T', starts: '2027-01-09', time: '', schedule: '', duration: '', mode: '', earlyBird: 21500, paidOutside: 0 };
const order = (id: string, batch?: string, status = 'paid', kind = 'course') => ({ id, status, notes: { kind, ...(batch ? { batch } : {}) } });

test('only paid course orders that name a batch take a seat', () => {
  const seats = paidSeats([order('1', 'pw'), order('2', 'pw', 'attempted'), order('3', 'pw', 'created'), order('4'), order('5', 'pw', 'paid', 'resource'), { id: '6', status: 'paid', notes: [] }], []);
  assert.deepEqual(seats, { pw: 1 });
});

test('a full refund frees the seat; a failed try, partial refund or second payment does not', () => {
  const orders = ['1', '2', '3', '4'].map((x) => order(x, 'pw'));
  const seats = paidSeats(orders, [
    { order_id: '1', status: 'refunded' }, { order_id: '2', status: 'failed' }, { order_id: '2', status: 'captured' },
    { order_id: '3', status: 'captured' }, { order_id: '4', status: 'refunded' }, { order_id: '4', status: 'captured' }, { order_id: null, status: 'captured' },
  ]);
  assert.deepEqual(seats, { pw: 3 });
});

test('a bundle order takes one seat in each batch', () => {
  assert.deepEqual(paidSeats([order('1', 'pw,ai,sdet'), order('2', 'ai')], []), { pw: 1, ai: 2, sdet: 1 });
});

test('the early fee covers exactly five paid seats, then the normal fee is back', () => {
  for (let n = 0; n < 5; n++) assert.deepEqual(courseQuote(b, 25000, { pw: n }, rules), { fee: 21500, regular: 25000, early: { left: 5 - n, total: 5 }, batchIds: ['pw'] });
  for (const n of [5, 6]) assert.deepEqual(courseQuote(b, 25000, { pw: n }, rules), { fee: 25000, regular: 25000, early: null, batchIds: ['pw'] });
});

test('students who paid outside the website take seats too', () => {
  assert.equal(courseQuote({ ...b, paidOutside: 2 }, 25000, { pw: 1 }, rules).early?.left, 2);
  assert.equal(courseQuote({ ...b, paidOutside: 2 }, 25000, { pw: 3 }, rules).fee, 25000);
});

test('a batch is full at ten paid students, counting those who paid outside the website', () => {
  assert.equal(courseQuote(b, 25000, { pw: 9 }, rules).full, undefined);
  assert.equal(courseQuote(b, 25000, { pw: 10 }, rules).full, true);
  assert.equal(courseQuote({ ...b, paidOutside: 3 }, 25000, { pw: 7 }, rules).full, true);
  assert.equal(courseQuote(undefined, 25000, { pw: 10 }, rules).full, undefined);
  assert.equal(batchRules.maxSize, 10);
});

test('enrolment stays open for seven days after the demo, India time', () => {
  assert.ok(openBatch([b], 'c', 7, Date.parse('2027-01-16T23:00:00+05:30')));
  assert.equal(openBatch([b], 'c', 7, Date.parse('2027-01-17T00:30:00+05:30')), undefined);
  assert.equal(courseQuote(undefined, 25000, {}, rules).fee, 25000);
});

test('the bundle sells only while every batch has an early seat left', () => {
  const ai = { ...b, id: 'ai' };
  assert.deepEqual(bundleQuote([b, ai], [25000, 10000], 30000, { pw: 1, ai: 4 }, rules), { fee: 30000, regular: 35000, early: { left: 1, total: 5 }, batchIds: ['pw', 'ai'] });
  assert.equal(bundleQuote([b, ai], [25000, 10000], 30000, { ai: 5 }, rules), null);
  assert.equal(bundleQuote([b, undefined], [25000, 10000], 30000, {}, rules), null);
});

test('the live dates and fees are the agreed ones', () => {
  const day = (s?: string) => new Date(s!).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
  assert.deepEqual(batches.map((x) => [x.course, day(x.starts), x.starts, day(x.classesFrom), x.classesFrom, x.earlyBird]), [
    ['playwright-typescript-automation', 'Sat', '2027-01-09', 'Mon', '2027-01-11', 21500],
    ['ai-for-testers', 'Sun', '2027-01-10', 'Sat', '2027-01-16', 8500],
    ['sdet-interview-bootcamp', 'Sun', '2027-01-17', 'Sat', '2027-01-23', 5000],
    ['full-stack-testing', 'Sat', '2027-01-16', 'Mon', '2027-01-18', 47000],
  ]);
  assert.equal(new Set(batches.map((x) => x.id)).size, batches.length);
  for (const x of batches) assert.ok(Date.parse(x.classesFrom!) - Date.parse(x.starts) <= batchRules.waitDays * 86400000);
  assert.equal(bundle.price, 34000);
  assert.equal(earlyBirdRules.seats, 5);
});
