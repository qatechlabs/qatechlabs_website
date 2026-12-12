import { test } from 'node:test';
import assert from 'node:assert/strict';
import { prepare, search, tokens } from '../src/lib/lib-search.ts';

const docs = prepare([
  { k: 'term', t: 'Flaky test', a: 'A test that sometimes passes and sometimes fails with no change to the code.', u: '/a', s: 'Automation', x: 'flakiness' },
  { k: 'qa', t: '401 vs 403?', a: '401 is not authenticated, 403 is not allowed.', u: '/b', s: 'API' },
  { k: 'qa', t: 'What do 200, 201, 400, 401, 403 and 500 mean?', a: 'Success, created, bad request, unauthenticated, forbidden, server error.', u: '/c', s: 'API' },
  { k: 'term', t: 'RAG (retrieval-augmented generation)', a: 'Retrieve documents first, then answer from them.', u: '/d', s: 'AI for QA', x: 'retrieval augmented generation' },
  { k: 'post', t: 'A bug report developers fix fast', a: 'How to write it.', u: '/e', s: 'Manual' },
]);

test('question words are ignored and plurals still match', () => {
  assert.deepEqual(tokens('What is a flaky test?'), ['flaky', 'test']);
  assert.equal(search(docs, 'what are flaky tests').hits[0].u, '/a');
});
test('the shortest title that is the question wins', () => {
  assert.equal(search(docs, '401 vs 403').hits[0].u, '/b');
});
test('extra words find a term', () => {
  assert.equal(search(docs, 'flakiness').hits[0].u, '/a');
  assert.equal(search(docs, 'what is rag').hits[0].u, '/d');
});
test('past tense matches the base word', () => {
  assert.equal(search(docs, 'bug report fixed').hits[0].u, '/e');
});
test('a question the library cannot answer returns nothing', () => {
  assert.equal(search(docs, 'salary on mars').hits.length, 0);
  assert.equal(search(docs, '').hits.length, 0);
});

test('glossary terms have unique page addresses', async () => {
  const fs = await import('node:fs');
  const names: string[] = [];
  for (const f of ['core', 'automation', 'ai', 'more']) names.push(...[...fs.readFileSync(new URL(`../src/data/glossary/${f}.ts`, import.meta.url), 'utf8').matchAll(/^  \['((?:[^'\\]|\\.)*)'/gm)].map((m) => m[1]));
  const slug = (s: string) => s.toLowerCase().replace(/\(([^)]*)\)/g, ' $1 ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const slugs = names.map(slug);
  assert.ok(names.length > 250);
  assert.equal(new Set(slugs).size, slugs.length);
});
