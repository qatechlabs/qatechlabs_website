import { test } from 'node:test';
import assert from 'node:assert/strict';
import { signLicence, readLicence, expiryFrom } from '../src/lib/license.ts';

const secret = 'test-secret';
const lic = { p: 'pro-365', m: 'a@example.com', i: 'pay_ABC123', e: Date.now() + 86400000 };

test('a signed key reads back with its plan and expiry', () => {
  const key = signLicence(secret, lic);
  assert.match(key, /^QTL\.[\w-]+\.[\w-]+$/);
  assert.deepEqual(readLicence(secret, key), lic);
  assert.deepEqual(readLicence(secret, `  ${key}\n`), lic);
});

test('the same payment always gives the same key', () => {
  assert.equal(signLicence(secret, lic), signLicence(secret, { ...lic }));
});

test('tampered, foreign, expired and junk keys are rejected', () => {
  const key = signLicence(secret, lic);
  const [, payload, sig] = key.split('.');
  const longer = Buffer.from(JSON.stringify({ ...lic, e: lic.e + 10 * 365 * 86400000 })).toString('base64url');
  assert.equal(readLicence(secret, `QTL.${longer}.${sig}`), null);
  assert.equal(readLicence('other-secret', key), null);
  assert.equal(readLicence(secret, key, lic.e + 1), null);
  assert.equal(readLicence(secret, `XYZ.${payload}.${sig}`), null);
  for (const junk of ['', 'QTL', 'QTL..', 'QTL.a.b', 'null']) assert.equal(readLicence(secret, junk), null);
});

test('expiry counts days from the payment time', () => {
  assert.equal(expiryFrom(1_700_000_000, 30), 1_700_000_000_000 + 30 * 86400000);
});
