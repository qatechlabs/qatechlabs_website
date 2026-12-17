// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// Premium files (served only after payment by /api/download).
const privateDir = './private/resources';
const premiumFiles = existsSync(privateDir) ? readdirSync(privateDir).map((f) => `${privateDir}/${f}`) : [];
// The trainer's signature for certificates. Kept out of this public repo, like the premium files.
const signatureFile = './private/certificate/signature.png';
if (existsSync(signatureFile)) premiumFiles.push(signatureFile);

// Sitemap "last changed" dates. Google ignores lastmod once it sees it is not accurate, so
// only pages whose real date we know get one: blog posts (updatedDate, else pubDate).
// Every other page leaves lastmod out rather than claiming it changed at every build.
const blogDir = './src/content/blog';
const blogDates = Object.fromEntries(
  (existsSync(blogDir) ? readdirSync(blogDir).filter((f) => f.endsWith('.md')) : []).map((f) => {
    const fm = readFileSync(`${blogDir}/${f}`, 'utf8').split('---')[1] ?? '';
    const date = fm.match(/^updatedDate:\s*(\S+)/m)?.[1] ?? fm.match(/^pubDate:\s*(\S+)/m)?.[1];
    return [`/blog/${f.replace(/\.md$/, '')}`, date];
  }).filter(([, d]) => d),
);

export default defineConfig({
  site: 'https://www.qatechlabs.com',
  integrations: [sitemap({
    // Pages that render with noindex (Base.astro records them while building) stay out too.
    filter: (page) => !(globalThis.__qtlNoindex?.has(new URL(page).pathname.replace(/\/+$/, '') || '/')) && !page.includes('/print/') && !page.includes('/payment/') && !page.includes('/404') && !page.includes('/enrolment-agreement') && !page.includes('/certificates/'),
    serialize: (item) => {
      const url = item.url.replace(/(.)\/$/, '$1');
      const date = blogDates[new URL(url).pathname];
      const { lastmod: _drop, changefreq: _cf, ...rest } = item;
      return { ...rest, url, ...(date ? { lastmod: new Date(date).toISOString() } : {}) };
    },
  })],
  adapter: vercel({ includeFiles: premiumFiles }),
  vite: { plugins: [tailwindcss()] },
});
