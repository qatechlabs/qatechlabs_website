// The CSV a visitor downloads must hold the same cases as the page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const name of ['upi-payment-test-cases', 'online-shop-test-cases-india']) {
  test(`${name}: CSV and page list the same cases`, () => {
    const page = readFileSync(`src/content/resources/${name}.md`, 'utf8');
    const csv = readFileSync(`public/downloads/resources/${name}.csv`, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/).slice(1);
    const cases = [...page.matchAll(/^\| \*\*(\w+-\d+)\*\* (P\d) \| (.+?) \| (.+?) \|$/gm)].map((m) => m.slice(1, 5));
    assert.ok(cases.length > 20);
    assert.equal(csv.length, cases.length);
    assert.match(page, new RegExp(`description: "${cases.length} ready-to-run`));
    cases.forEach(([id, priority, action, expected], i) => {
      assert.ok(csv[i].startsWith(`${id},${priority},`));
      assert.ok(csv[i].includes(action) && csv[i].includes(expected), id);
    });
  });
}
