/** Library search, run in the browser over /library-index.json. Pure functions so they can be tested. */
export interface Doc { k: string; t: string; a: string; u: string; s: string; x?: string; _t: string; _x: string; _a: string; _p: string }

const STOP = new Set('a an the of in on to for is are was be do does did i we you it this that what whats which who how why when where can should would and or vs versus between difference differences explain define definition meaning mean means tell me about please with my your'.split(' '));
export const norm = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9+#.]+/g, ' ').replace(/\.(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim()} `;

export function prepare(raw: Omit<Doc, '_t' | '_x' | '_a' | '_p'>[]): Doc[] {
  return raw.map((d) => ({ ...d, _t: norm(d.t), _x: norm(`${d.x ?? ''} ${d.s}`), _a: norm(d.a), _p: ` ${tokens(d.t).join(' ')} ` }));
}

/** Light stemming: matching is by word start, so "tests", "testing" and "fixed" find "test" and "fix". */
const stem = (w: string) => (w.length > 6 && w.endsWith('ing') ? w.slice(0, -3) : w.length > 5 && w.endsWith('ed') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);

/** Words that matter in a question, without a trailing plural "s" so "tests" finds "test". */
export function tokens(query: string): string[] {
  const all = norm(query).trim().split(' ').filter(Boolean);
  const kept = all.filter((w) => !STOP.has(w));
  return [...new Set((kept.length ? kept : all).map((w) => stem(w)))];
}

const KIND: Record<string, number> = { lesson: 8, term: 7, app: 3, guide: 3, qa: 2, post: 2, course: 1, tool: 1 };

export function search(docs: Doc[], query: string): { hits: Doc[]; tokens: string[]; loose: boolean } {
  const toks = tokens(query);
  if (!toks.length) return { hits: [], tokens: toks, loose: false };
  const phrase = ` ${toks.join(' ')}`;
  const defining = /^\s*(what|define|meaning|explain)\b/i.test(query) || toks.length <= 2;
  const scored: { d: Doc; sc: number; n: number; strong: number }[] = [];
  for (const d of docs) {
    let sc = 0, n = 0, inTitle = 0, strong = 0;
    for (const t of toks) {
      const w = ` ${t}`;
      const a = d._t.includes(w), b = d._x.includes(w), c = d._a.includes(w);
      if (a || b || c) n++;
      if (a || b) strong++;
      if (a) { sc += d._t.includes(`${w} `) ? 12 : 9; inTitle++; } else if (b) sc += 6; else if (c) sc += 2;
      if (c && (a || b)) sc += 1;
    }
    if (!n) continue;
    if (inTitle === toks.length) sc += 10;
    if (d._p.includes(phrase)) sc += 12;
    if (d._p.trim() === phrase.trim()) sc += 14;
    if (d._x.includes(phrase)) sc += 6;
    sc += (KIND[d.k] ?? 0) * (defining || d.k !== 'term' ? 1 : 0.4);
    // A short title that is mostly the question beats a long one that merely contains the words.
    sc += 10 * Math.min(1, inTitle / d._p.trim().split(' ').length);
    scored.push({ d, sc, n, strong });
  }
  let pool = scored.filter((s) => s.n === toks.length);
  let loose = false;
  // Nothing has every word: accept answers whose title carries most of them, never a single stray word.
  if (!pool.length && toks.length > 2) { const need = Math.max(2, Math.ceil(toks.length * 0.6)); pool = scored.filter((s) => s.strong >= need).map((s) => ({ ...s, sc: s.sc + s.n * 8 })); loose = pool.length > 0; }
  pool.sort((x, y) => y.sc - x.sc);
  return { hits: pool.slice(0, 60).map((s) => s.d), tokens: toks, loose };
}
