/**
 * Generates downloadable PDFs from the built site.
 *   npm run build && npm run pdfs
 * Needs Playwright with Chromium installed locally (npx playwright install chromium).
 * Output (commit these files):
 *   public/downloads/syllabus/<course>.pdf      free, linked from each course page
 *   public/downloads/resources/<resource>.pdf   free resources
 *   private/resources/<resource>.pdf            premium resources, served only after payment
 */
import { createServer } from 'node:http';
import { readFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';

// Uses whichever Playwright is available (project or global install).
const { chromium } = createRequire(import.meta.url)('playwright');

const ROOT = existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const TYPES = { '.html': 'text/html', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const candidates = [join(ROOT, path), join(ROOT, path, 'index.html'), join(ROOT, path + '.html')];
  for (const f of candidates) {
    try {
      const body = await readFile(f);
      res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
      return res.end(body);
    } catch {}
  }
  res.writeHead(404).end('not found');
});
await new Promise((r) => server.listen(4399, r));
const base = 'http://localhost:4399';

async function slugs(dir) {
  try { return (await readdir(join(ROOT, dir), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name); }
  catch { return []; }
}

const jobs = [
  ...(await slugs('print/syllabus')).map((s) => ({ url: `/print/syllabus/${s}`, out: `public/downloads/syllabus/${s}.pdf` })),
  ...(await slugs('print/resource')).map((s) => ({ url: `/print/resource/${s}`, out: null, slug: s })),
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const job of jobs) {
  await page.goto(base + job.url, { waitUntil: 'networkidle' });
  let out = job.out;
  if (!out) {
    const access = await page.locator('meta[name="qtl-access"]').getAttribute('content');
    out = access === 'paid' ? `private/resources/${job.slug}.pdf` : `public/downloads/resources/${job.slug}.pdf`;
  }
  await mkdir(out.split('/').slice(0, -1).join('/'), { recursive: true });
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('✓', out);
}
await browser.close();
server.close();
