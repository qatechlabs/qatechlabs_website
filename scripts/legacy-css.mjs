// Makes the built CSS readable by older browsers (smart TVs, old phones and tablets).
// The site is written with Tailwind 4, whose output needs a 2023 browser: cascade layers, color-mix(),
// oklch colours, range media queries and nesting. Older engines drop all of it and show an unstyled page.
// This pass keeps the look for modern browsers and rewrites those features into plain CSS:
//   1. cascade layers are flattened into ordinary rules (same order of precedence),
//   2. color-mix() with theme variables is worked out to a fixed colour,
//   3. the newer viewport units (svh, dvh, lvh) get a plain vh line before them,
//   4. rules that use :is() or :where() get a spelled-out copy that only pre-2021 browsers apply,
//   5. Lightning CSS lowers the remaining modern syntax for the targets below.
import postcss from 'postcss';
import cascadeLayers from '@csstools/postcss-cascade-layers';
import isPseudo from '@csstools/postcss-is-pseudo-class';
import { transform } from 'lightningcss';

const targets = { chrome: 68 << 16, safari: 12 << 16, firefox: 68 << 16, samsung: 10 << 16 };
const NAMES = ['properties', 'theme', 'base', 'components', 'utilities'];
// A marker rule in every layer, so each stylesheet is flattened with the same weights (removed afterwards).
const LAYERS = `@layer ${NAMES.join(', ')};` + NAMES.map((n) => `@layer ${n}{.__layer-mark{top:0}}`).join('');

/** Theme variables that have one value for the whole site (declared only on :root / html). */
function rootVars(root) {
  const vars = new Map(), blocked = new Set();
  root.walkDecls(/^--/, (d) => {
    const sel = d.parent?.selector ?? '';
    if (sel.includes('[data-theme')) return;                       // unused preview themes
    const inAt = d.parent?.parent?.type === 'atrule' && !/^(layer|supports)$/.test(d.parent.parent.name);
    const isRoot = sel.split(',').every((s) => /^(:root|html|:host|:root\s*,\s*:host)$/.test(s.trim()));
    if (isRoot && !inAt) vars.set(d.prop, d.value); else blocked.add(d.prop);
  });
  blocked.forEach((k) => vars.delete(k));
  return vars;
}

function resolve(value, vars, depth = 0) {
  if (depth > 8) return null;
  let ok = true;
  const out = value.replace(/var\(\s*(--[\w-]+)\s*(?:,([^()]*(?:\([^()]*\)[^()]*)*))?\)/g, (_, name, fb) => {
    const v = vars.get(name) ?? (fb !== undefined ? fb.trim() : null);
    if (v == null) { ok = false; return _; }
    const r = resolve(v, vars, depth + 1);
    if (r == null) { ok = false; return _; }
    return r;
  });
  return ok && !out.includes('var(') ? out : null;
}

// Finds each color-mix(...) / oklch(...) call in a value (balanced brackets) and hands it to fn.
function eachColorCall(value, fn) {
  let out = '', i = 0;
  const re = /(color-mix|oklch|oklab)\(/g;
  for (let m; (m = re.exec(value)); ) {
    let depth = 0, j = m.index + m[0].length - 1;
    for (; j < value.length; j++) { if (value[j] === '(') depth++; else if (value[j] === ')' && --depth === 0) break; }
    out += value.slice(i, m.index) + fn(value.slice(m.index, j + 1));
    i = j + 1; re.lastIndex = i;
  }
  return out + value.slice(i);
}

const fixVars = (vars) => ({
  postcssPlugin: 'fixed-color-mix',
  Declaration(d) {
    if (!/color-mix\(|oklch\(|oklab\(/.test(d.value) || !d.value.includes('var(')) return;
    if (d.parent?.selector?.includes('[data-theme')) return;
    d.value = eachColorCall(d.value, (call) => (call.includes('var(') ? resolve(call, vars) ?? call : call));
  },
  // Tailwind writes a rough stand-in for older browsers (the solid colour, no transparency) and keeps the real
  // colour inside "@supports (color-mix)". Once that colour is fixed, the block can apply to every browser.
  OnceExit(root) {
    root.walkAtRules('supports', (at) => {
      if (!/color-mix\(/.test(at.params)) return;
      let left = false;
      at.walkDecls((d) => { if (/color-mix\(/.test(d.value) && d.value.includes('var(')) left = true; });
      if (!left) at.replaceWith(at.nodes);
    });
  },
});

// svh / dvh / lvh arrived in 2022: put the same line in plain vh before it, so older engines keep a height.
const vhFallback = {
  postcssPlugin: 'vh-fallback',
  Declaration(d) {
    if (!/\d(svh|dvh|lvh)\b/.test(d.value) || d.prop.startsWith('--')) return;
    const plain = d.value.replace(/(\d)(?:svh|dvh|lvh)\b/g, '$1vh');
    if (d.prev()?.prop !== d.prop) d.cloneBefore({ value: plain });
  },
};

// :is() and :where() arrived together with aspect-ratio (early 2021). A browser without them drops the whole rule,
// so each such rule gets a copy with the selector written out, inside a block only those browsers read.
function spellOutIs(root) {
  const expand = postcss([isPseudo({ preserve: false, onComplexSelector: 'warning' })]);
  root.walkRules((rule) => {
    if (!/:(is|where)\(/.test(rule.selector)) return;
    let p = rule.parent, skip = false;
    while (p && p.type !== 'root') { if (p.type === 'atrule' && (/keyframes/.test(p.name) || p.params.includes('aspect-ratio'))) skip = true; p = p.parent; }
    if (skip) return;
    const copy = rule.clone({ selector: rule.selector.replace(/:where\(/g, ':is(') });
    let out;
    try { out = expand.process(postcss.root().append(copy), { from: undefined }).root; } catch { return; }
    out.walkRules((r) => { if (/:(is|where)\(/.test(r.selector)) r.remove(); });
    if (!out.nodes.length) return;
    const wrap = postcss.atRule({ name: 'supports', params: 'not (aspect-ratio:1/1)' });
    wrap.append(out.nodes);
    rule.before(wrap);
  });
}

const RUN = /(?::not\(#\\#\))+/g;
const maxRun = (css) => Math.max(0, ...(css.match(RUN) ?? []).map((m) => m.length / 9));

/**
 * @param sharedVars theme variables from the shared stylesheet
 * @param weight how strongly rules outside layers are weighted in the shared stylesheet; page stylesheets are
 *   brought to the same weight so that a page rule and a shared rule still compare as they did before.
 */
export async function legacyCss(css, sharedVars, weight) {
  const withOrder = LAYERS + css; // always: rules outside layers must outrank layered ones in every file
  const root = postcss.parse(withOrder);
  const vars = new Map([...(sharedVars ?? []), ...rootVars(root)]);
  const out = await postcss([fixVars(vars), vhFallback, cascadeLayers()]).process(root, { from: undefined });
  out.root.walkRules(/__layer-mark/, (r) => r.remove());
  const own = maxRun(out.root.toString());
  if (weight && own && own !== weight) {
    const from = ':not(#\\#)'.repeat(own), to = ':not(#\\#)'.repeat(weight);
    out.root.walkRules((r) => { if (r.selector.includes(from)) r.selector = r.selector.split(from).join(to); });
  }
  spellOutIs(out.root);
  const { code } = transform({ filename: 'site.css', code: Buffer.from(out.root.toString()), minify: true, targets, errorRecovery: true });
  return { css: code.toString(), vars, weight: weight ?? own };
}
