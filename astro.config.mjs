// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, existsSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import { legacyCss } from './scripts/legacy-css.mjs';
import { transformWithOxc } from 'vite';

// Older browsers (smart TVs, old phones) cannot read Tailwind 4's modern CSS and showed an unstyled page.
// Every built stylesheet is rewritten into plain CSS, and scripts are compiled to older syntax (build.target).
const oldBrowsers = () => ({
  name: 'old-browser-css',
  enforce: /** @type {'post'} */ ('post'),
  async generateBundle(_, bundle) {
    const css = Object.values(bundle).filter((f) => f.type === 'asset' && f.fileName.endsWith('.css'));
    const text = (f) => (typeof f.source === 'string' ? f.source : Buffer.from(f.source).toString());
    // The shared stylesheet holds the theme variables the page stylesheets refer to: do it first.
    css.sort((a, b) => Number(text(b).includes('@layer theme')) - Number(text(a).includes('@layer theme')));
    let vars, weight;
    for (const f of css) { const r = await legacyCss(text(f), vars, weight); f.source = r.css; vars ??= r.vars; weight ??= r.weight; }
    // Browser scripts: rewrite newer syntax (a?.b, a ?? b, a ||= b) that 2019 to 2021 browsers cannot parse.
    for (const f of Object.values(bundle)) {
      if (f.type !== 'chunk' || !/\?\.|\?\?|\|\|=|&&=/.test(f.code)) continue;
      const r = await transformWithOxc(f.code, f.fileName, { target: 'chrome79', sourcemap: false });
      if (!/@oxc-project\/runtime/.test(r.code)) f.code = r.code;
    }
  },
});

// Premium files (served only after payment by /api/download).
const privateDir = './private/resources';
const premiumFiles = existsSync(privateDir) ? readdirSync(privateDir).map((f) => `${privateDir}/${f}`) : [];

export default defineConfig({
  site: 'https://www.qatechlabs.com',
  integrations: [sitemap({
    filter: (page) => !page.includes('/print/') && !page.includes('/payment/') && !page.includes('/404') && !page.includes('/enrolment-agreement'),
    changefreq: 'weekly',
    lastmod: new Date(),
    serialize: (item) => ({ ...item, url: item.url.replace(/(.)\/$/, '$1') }),
  })],
  // Keep every stylesheet in a file: the old-browser pass below rewrites files, not styles inlined into pages.
  build: { inlineStylesheets: 'never' },
  adapter: vercel({ includeFiles: premiumFiles }),
  vite: { plugins: [tailwindcss(), oldBrowsers()] },
});
