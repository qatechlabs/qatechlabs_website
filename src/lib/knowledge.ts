/**
 * One searchable index of everything the site can answer: glossary terms, interview answers,
 * guides, articles, courses and tools. Built at build time, searched in the browser on /library.
 */
import { getCollection } from 'astro:content';
import { glossary, slugOf } from '../data/glossary';
import type { QA } from '../data/interview/types';
import { qaTools } from '../data/qa-tools';

const files = import.meta.glob<{ interview: Record<string, QA[]> }>('../data/interview/*.ts', { eager: true });

export type Kind = 'lesson' | 'term' | 'qa' | 'guide' | 'post' | 'app' | 'course' | 'tool';
export const kindLabel: Record<Kind, string> = { lesson: 'Lesson', app: 'Testing tool', term: 'Definition', qa: 'Interview answer', guide: 'Guide', post: 'Article', course: 'Course', tool: 'Tool' };
/** k kind, t title, a answer, u url, s subject, x extra words that should also find it. */
export interface Entry { k: Kind; t: string; a: string; u: string; s: string; x?: string }

export interface QuestionSet { course: string; title: string; days: { day: string; qas: { q: string; a: string; id: string }[] }[]; count: number }

/** Interview questions grouped by course, each with a stable anchor id. */
export async function questionSets(): Promise<QuestionSet[]> {
  const courses = (await getCollection('courses')).sort((a, b) => a.data.order - b.data.order);
  return courses.map((c) => {
    const data = files[`../data/interview/${c.id}.ts`]?.interview ?? {};
    const used = new Set<string>();
    const days = Object.entries(data).map(([day, list]) => ({
      day,
      qas: list.map(([q, a]) => {
        let id = slugOf(q).slice(0, 70).replace(/-$/, '') || 'q';
        for (let n = 2; used.has(id); n++) id = `${id.replace(/-\d+$/, '')}-${n}`;
        used.add(id);
        return { q, a, id };
      }),
    }));
    return { course: c.id, title: c.data.shortTitle, days, count: days.reduce((n, d) => n + d.qas.length, 0) };
  }).filter((s) => s.count > 0);
}

export async function buildKnowledge(): Promise<Entry[]> {
  const out: Entry[] = glossary.map((g) => ({ k: 'term', t: g.term, a: g.answer, u: `/library/glossary/${g.slug}`, s: g.subject, x: g.also }));

  // The same question is asked in more than one course; keep the first answer only.
  const seen = new Set<string>();
  for (const set of await questionSets()) for (const d of set.days) for (const qa of d.qas) {
    const key = qa.q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ k: 'qa', t: qa.q, a: qa.a, u: `/library/questions/${set.course}#${qa.id}`, s: set.title, x: d.day });
  }

  for (const l of await getCollection('lessons')) {
    // A lesson is found by its title, its summary and its section headings.
    const heads = [...(l.body ?? '').matchAll(/^##\s+(.+)$/gm)].map((m) => m[1]).join(' ');
    out.push({ k: 'lesson', t: l.data.title, a: l.data.description, u: `/library/lessons/${l.id}`, s: l.data.track, x: `${heads} lesson tutorial` });
  }
  for (const [name, cat, what, , cost] of qaTools) out.push({ k: 'app', t: name, a: what, u: `/library/testing-tools#${slugOf(name)}`, s: cat, x: `tool ${cost === 'open' ? 'open source free' : cost}` });
  for (const r of await getCollection('resources')) out.push({ k: 'guide', t: r.data.title, a: r.data.description, u: `/resources/${r.id}`, s: r.data.topic, x: `${r.data.type} ${r.data.access === 'free' ? 'free download pdf' : 'premium'} ${r.data.contents.join(' ')}` });
  for (const p of await getCollection('blog', ({ data }) => !data.draft)) out.push({ k: 'post', t: p.data.title, a: p.data.description, u: `/blog/${p.id}`, s: p.data.topic });
  for (const c of await getCollection('courses')) out.push({ k: 'course', t: c.data.title, a: c.data.summary, u: `/courses/${c.id}`, s: c.data.level, x: `${c.data.tools.join(' ')} ${c.data.modules.map((m) => m.title).join(' ')} live training class` });
  out.push(
    { k: 'tool', t: 'Indian test data generator', a: 'Generate realistic, fake Indian test data in the browser: Aadhaar, PAN, GSTIN, IFSC, UPI ids, phone numbers and addresses. Free.', u: '/tools/indian-test-data-generator', s: 'Free tool', x: 'fake data aadhaar pan gstin upi ifsc synthetic' },
    { k: 'tool', t: 'Test Data Pro', a: 'Bulk test data rows and an API for teams that need Indian test data at volume.', u: '/tools/test-data-pro', s: 'Tool', x: 'api bulk csv' },
    { k: 'tool', t: 'Test data masking', a: 'Mask personal data in a copy of your database so it is safe to test with, for PostgreSQL and MySQL.', u: '/tools/test-data-masking', s: 'Tool', x: 'privacy dpdp anonymise database masking' },
  );
  return out;
}

/** Interview questions that mention a glossary term, for its page. */
export function questionsAbout(term: string, sets: QuestionSet[], max = 5) {
  const needle = term.replace(/\(.*?\)/g, '').trim().toLowerCase();
  const alt = /\(([^)]+)\)/.exec(term)?.[1]?.toLowerCase();
  const hits: { q: string; a: string; url: string }[] = [];
  const seen = new Set<string>();
  const has = (q: string, n: string) => new RegExp(`(^|[^a-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`).test(q);
  for (const s of sets) for (const d of s.days) for (const qa of d.qas) {
    const q = qa.q.toLowerCase();
    if (seen.has(q) || !(has(q, needle) || (alt && alt.length > 2 && has(q, alt)))) continue;
    seen.add(q);
    hits.push({ q: qa.q, a: qa.a, url: `/library/questions/${s.course}#${qa.id}` });
    if (hits.length >= max) return hits;
  }
  return hits;
}
