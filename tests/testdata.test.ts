// Run: node --experimental-strip-types --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  verhoeffDigit, isValidAadhaar, aadhaar, isValidPan, gstinCheckChar, isValidGstin, isValidIfsc,
  isValidMobile, isValidUpi, makeRng, generate, person, toCsv, toSql, toJson, FIELDS, CITIES, type Field,
} from '../src/lib/testdata/india.ts';

test('Verhoeff matches the published example (236 -> 3)', () => {
  assert.equal(verhoeffDigit('236'), 3);
});

test('GSTIN check character matches a published example', () => {
  assert.equal(gstinCheckChar('27AAPFU0939F1Z'), 'V');
  assert.ok(isValidGstin('27AAPFU0939F1ZV'));
  assert.ok(!isValidGstin('27AAPFU0939F1ZA'));
});

test('validators reject wrong formats', () => {
  assert.ok(!isValidAadhaar('123456789012')); // starts with 1
  assert.ok(!isValidAadhaar('23412341234')); // 11 digits
  assert.ok(!isValidPan('ABCDE1234F')); // 4th letter D is not a holder type
  assert.ok(!isValidIfsc('SBIN1234567')); // 5th char must be 0
  assert.ok(!isValidMobile('5123456789'));
});

test('5,000 generated people all pass every format check', () => {
  const r = makeRng(42);
  for (let i = 0; i < 5000; i++) {
    const p = person(r);
    assert.ok(isValidAadhaar(p.aadhaar), p.aadhaar);
    assert.ok(isValidPan(p.pan), p.pan);
    assert.equal(p.pan[3], 'P');
    assert.equal(p.pan[4], p.full_name.split(' ')[1][0].toUpperCase());
    assert.ok(isValidGstin(p.gstin), p.gstin);
    assert.equal(p.gstin.slice(2, 12)[3], 'C');
    const city = CITIES.find((c) => c.city === p.city)!;
    assert.equal(p.gstin.slice(0, 2), city.gst);
    assert.equal(p.state, city.state);
    const pin = Number(p.pin_code);
    assert.ok(pin >= city.pin[0] && pin <= city.pin[1]);
    assert.ok(isValidIfsc(p.ifsc), p.ifsc);
    assert.ok(isValidMobile(p.mobile), p.mobile);
    assert.ok(isValidUpi(p.upi_id), p.upi_id);
    assert.match(p.email, /@example\.com$/);
    assert.match(p.date_of_birth, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(p.account_number, /^[1-9]\d{10,15}$/);
  }
});

test('a lone Aadhaar is valid and changes when one digit changes', () => {
  const a = aadhaar(makeRng(7));
  assert.ok(isValidAadhaar(a));
  const flipped = a.slice(0, 5) + ((Number(a[5]) + 1) % 10) + a.slice(6);
  assert.ok(!isValidAadhaar(flipped));
});

test('same seed gives the same data; row count is capped', () => {
  const fields = Object.keys(FIELDS) as Field[];
  assert.deepEqual(generate(20, fields, 99), generate(20, fields, 99));
  assert.notDeepEqual(generate(20, fields, 99), generate(20, fields, 100));
  assert.equal(generate(5000, ['aadhaar'], 1).length, 1000);
  assert.equal(generate(0, ['aadhaar'], 1).length, 1);
});

test('exports escape quotes and commas', () => {
  const rows = [{ full_name: "D'Souza, Mary", city: 'Say "hi"' }];
  const f: Field[] = ['full_name', 'city'];
  assert.equal(toCsv(rows, f), 'full_name,city\n"D\'Souza, Mary","Say ""hi"""\n');
  assert.equal(toSql(rows, f, 'users; DROP'), "INSERT INTO usersDROP (full_name, city) VALUES ('D''Souza, Mary', 'Say \"hi\"');\n");
  assert.deepEqual(JSON.parse(toJson(rows)), rows);
});
