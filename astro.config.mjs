// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, existsSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// Premium files (served only after payment by /api/download).
const privateDir = './private/resources';
const premiumFiles = existsSync(privateDir) ? readdirSync(privateDir).map((f) => `${privateDir}/${f}`) : [];
// The trainer's signature for certificates. Kept out of this public repo, like the premium files.
const signatureFile = './private/certificate/signature.png';
if (existsSync(signatureFile)) premiumFiles.push(signatureFile);

export default defineConfig({
  site: 'https://www.qatechlabs.com',
  integrations: [sitemap({
    filter: (page) => !page.includes('/print/') && !page.includes('/payment/') && !page.includes('/404') && !page.includes('/enrolment-agreement') && !page.includes('/certificates/'),
    changefreq: 'weekly',
    lastmod: new Date(),
    serialize: (item) => ({ ...item, url: item.url.replace(/(.)\/$/, '$1') }),
  })],
  adapter: vercel({ includeFiles: premiumFiles }),
  vite: { plugins: [tailwindcss()] },
});
