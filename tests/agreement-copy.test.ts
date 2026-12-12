import { test } from 'node:test';
import assert from 'node:assert/strict';
import { agreementTicks, ownerCopy } from '../src/lib/agreement-copy.ts';

const record = {
  id: 'AGR-TEST1', v: '2026-12-09.2', c: 'api-testing-postman', nm: 'Asha Rao', e: 'asha@example.com', p: '919876543210',
  at: '2026-12-12T11:40:00.000Z', ip: '203.0.113.7', ua: 'Mozilla/5.0', otp: 'email',
};

test('the owner copy holds every piece of proof', () => {
  const ticks = agreementTicks(10);
  const { subject, text } = ownerCopy(record, { courseTitle: 'API Testing with Postman', typedName: 'Asha Rao', ticks, agreementUrl: 'https://www.qatechlabs.com/enrolment-agreement' });
  assert.match(subject, /Agreement signed: Asha Rao \(API Testing with Postman\) AGR-TEST1/);
  for (const s of ['AGR-TEST1', '2026-12-09.2', 'asha@example.com', '919876543210', '203.0.113.7', 'Mozilla/5.0', '12 Dec 2026', '5:10:00', 'code sent by email', 'Typed signature: Asha Rao', '/enrolment-agreement'])
    assert.ok(text.includes(s), `missing ${s}`);
  for (const [, t] of ticks) assert.ok(text.includes(t));
  assert.ok(text.includes('within 10 days'));
});

test('tick ids match REQUIRED_TICKS in agreement.ts', () => {
  assert.deepEqual(agreementTicks(10).map(([id]) => id), ['payment', 'refund', 'makeup', 'recordings', 'declaration']);
});

test('typed-name-only signing is described as such', () => {
  const { text } = ownerCopy({ ...record, otp: 'none', ip: '' }, { courseTitle: 'X', typedName: 'Asha Rao', ticks: agreementTicks(10), agreementUrl: 'u' });
  assert.ok(text.includes('no code was sent'));
  assert.ok(text.includes('IP address: unknown'));
});
