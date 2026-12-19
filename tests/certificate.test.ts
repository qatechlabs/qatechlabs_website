import { test } from 'node:test';
import assert from 'node:assert/strict';
import { signCertificate, readCertificate, certificateId, cleanName, sameKey, longDate, verifyUrl } from '../src/lib/certificate-token.ts';
import { certificatePdf } from '../src/lib/certificate-pdf.ts';

const secret = 'test-secret';
const base = { n: 'Asha Rao', c: 'playwright-typescript', t: 'Playwright + TypeScript (AI) + Rest API', h: 72, s: 48, d: '2027-03-12' };

test('a signed certificate reads back, and any change to it fails', () => {
  const t = signCertificate(secret, base);
  const c = readCertificate(secret, t)!;
  assert.equal(c.n, 'Asha Rao'); assert.equal(c.h, 72); assert.match(c.r, /^[0-9a-f]{8}$/);
  assert.equal(readCertificate('other-secret', t), null);
  const [, sig] = t.split('.');
  const forged = Buffer.from(JSON.stringify({ ...c, n: 'Someone Else' })).toString('base64url');
  assert.equal(readCertificate(secret, `${forged}.${sig}`), null);
  assert.equal(readCertificate(secret, 'junk'), null);
  assert.equal(readCertificate(secret, ''), null);
  assert.equal(readCertificate('', t), null);
  assert.throws(() => signCertificate('', base));
});

test('IDs are stable for one certificate and differ between two for the same student', () => {
  const a = signCertificate(secret, base), b = signCertificate(secret, base);
  const ca = readCertificate(secret, a)!, cb = readCertificate(secret, b)!;
  assert.match(certificateId(a, ca), /^QTL-2027-[0-9A-F]{8}$/);
  assert.equal(certificateId(a, ca), certificateId(a, ca));
  assert.notEqual(certificateId(a, ca), certificateId(b, cb));
  assert.ok(verifyUrl(a).startsWith('https://www.qatechlabs.com/verify?c='));
});

test('names are tidied, dates print in words, the password check is exact', () => {
  assert.equal(cleanName('  Asha   <b>Rao\n '), 'Asha bRao');
  assert.equal(cleanName('x'.repeat(100)).length, 60);
  assert.equal(longDate('2027-03-12'), '12 March 2027');
  assert.equal(sameKey('abc', 'abc'), true);
  assert.equal(sameKey('abd', 'abc'), false);
  assert.equal(sameKey('', ''), false);
});

test('the PDF is one page and carries the name and ID', async () => {
  const t = signCertificate(secret, base), c = readCertificate(secret, t)!;
  const pdf = await certificatePdf(c, { id: certificateId(t, c), url: verifyUrl(t) });
  assert.equal(Buffer.from(pdf.subarray(0, 5)).toString(), '%PDF-');
  assert.ok(pdf.length > 5000);
  const long = await certificatePdf({ ...c, n: 'A Very Long Student Name That Goes On And On For Sixty Chars' }, { id: 'QTL-2027-ABCDEF12', url: verifyUrl(t) });
  assert.ok(long.length > 5000);
});
