import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, verify, createPublicKey } from 'node:crypto';
import { signMaskingLicence } from '../src/lib/masking-key.ts';
import { MASKING_PLANS, isMaskingPlan } from '../src/config/masking.ts';

// Same check the masking app runs (src/licence.ts in qatechlabs/testdata-masking).
function appReads(key: string, publicKeyPem: string) {
  const parts = key.split('.');
  if (parts.length !== 3 || parts[0] !== 'TV1') return null;
  const ok = verify(null, Buffer.from(`TV1.${parts[1]}`), createPublicKey(publicKeyPem), Buffer.from(parts[2], 'base64url'));
  return ok ? JSON.parse(Buffer.from(parts[1], 'base64url').toString()) : null;
}

const { publicKey, privateKey } = generateKeyPairSync('ed25519');
const pub = publicKey.export({ type: 'spki', format: 'pem' }).toString();
const priv = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();

test('masking keys are accepted by the app and carry company, plan, expiry and seats', () => {
  const e = Date.now() + 30 * 86400000;
  const key = signMaskingLicence(priv, { c: 'Acme Pvt Ltd', p: 'team', e, s: 10, i: 'pay_123' });
  assert.deepEqual(appReads(key, pub), { c: 'Acme Pvt Ltd', p: 'team', e, s: 10, i: 'pay_123' });
});

test('the same payment always gives the same key (recovery)', () => {
  const lic = { c: 'Acme', p: 'team' as const, e: 1800000000000, s: 10, i: 'pay_1' };
  assert.equal(signMaskingLicence(priv, lic), signMaskingLicence(priv, lic));
});

test('a key signed with another private key is refused', () => {
  const other = generateKeyPairSync('ed25519').privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
  assert.equal(appReads(signMaskingLicence(other, { c: 'x', p: 'team', e: 1, s: 1 }), pub), null);
});

test('plans are sane', () => {
  assert.ok(isMaskingPlan('team-30') && isMaskingPlan('team-365') && !isMaskingPlan('pro-30'));
  assert.ok(MASKING_PLANS['team-365'].price < MASKING_PLANS['team-30'].price * 12);
});
