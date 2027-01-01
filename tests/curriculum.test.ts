// Keeps the course page, day-by-day plan and interview questions in step with each other.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { curriculum } from '../src/data/curriculum.ts';

const dir = new URL('../src/content/courses/', import.meta.url);
for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const id = file.replace('.md', '');
  test(`${id}: modules, hours, sessions and questions line up`, async () => {
    const md = readFileSync(new URL(file, dir), 'utf8').split('\n---')[0];
    const titles = [...md.matchAll(/^  - title: "(.*)"$/gm)].map((m) => m[1]);
    const hours = [...md.matchAll(/^    hours: ([\d.]+)$/gm)].map((m) => Number(m[1]));
    const total = Number(md.match(/^hours: ([\d.]+)$/m)![1]);
    const sessions = Number(md.match(/^sessions: (\d+)$/m)![1]);
    const plan = curriculum[id];
    assert.deepEqual(plan.map((m) => m.module), titles);
    assert.deepEqual(plan.map((m) => m.days.length * 1.5), hours);
    assert.equal(hours.reduce((a, b) => a + b, 0), total);
    const days = plan.flatMap((m) => m.days.map((d) => d.title));
    assert.equal(days.length, sessions);
    const { interview } = await import(`../src/data/interview/${id}.ts`);
    assert.deepEqual(Object.keys(interview).sort(), [...days].sort());
  });
}
