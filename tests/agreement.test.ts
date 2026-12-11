import { test } from 'node:test';
import assert from 'node:assert/strict';
import { signToken, readToken, hashCode, newCode, newId, normPhone, normName } from '../src/lib/agreement-token.ts';

const secret = 'test-secret';

test('a signed acceptance reads back, and tampering or the wrong kind fails', () => {
  const data = { exp: Date.now() + 60000, id: 'AGR-1', c: 'playwright', e: 'a@b.com', p: '919876543210' };
  const t = signToken(secret, 'acc', data);
  assert.deepEqual(readToken(secret, 'acc', t), data);
  assert.equal(readToken(secret, 'otp', t), null);
  assert.equal(readToken('other', 'acc', t), null);
  const [p, s] = t.split('.');
  const forged = Buffer.from(JSON.stringify({ ...data, c: 'selenium' })).toString('base64url');
  assert.equal(readToken(secret, 'acc', `${forged}.${s}`), null);
  assert.equal(readToken(secret, 'acc', `${p}.x${s}`), null);
  assert.equal(readToken(secret, 'acc', 'junk'), null);
});

test('expired tokens are rejected', () => {
  const t = signToken(secret, 'otp', { exp: Date.now() - 1 });
  assert.equal(readToken(secret, 'otp', t), null);
});

test('codes are 6 digits and the hash depends on code and nonce', () => {
  for (let i = 0; i < 50; i++) assert.match(newCode(), /^\d{6}$/);
  assert.equal(hashCode(secret, '123456', 'n1'), hashCode(secret, '123456', 'n1'));
  assert.notEqual(hashCode(secret, '123456', 'n1'), hashCode(secret, '123457', 'n1'));
  assert.notEqual(hashCode(secret, '123456', 'n1'), hashCode(secret, '123456', 'n2'));
});

test('phones and names are normalised for matching', () => {
  assert.equal(normPhone('98765 43210'), '919876543210');
  assert.equal(normPhone('+91 98765-43210'), '919876543210');
  assert.equal(normName('  Ravi  KUMAR. '), normName('ravi kumar'));
  assert.notEqual(normName('Ravi Kumar'), normName('Ravi K'));
  assert.match(newId(), /^AGR-\d{8}-[0-9A-F]{8}$/);
});
