/**
 * Automatic QA and AI news: everything the official sources published in the last 7 days.
 * /api/news fetches these public feeds, merges and sorts them, and Vercel's CDN caches the
 * result for an hour, so the "last 24 hours" group on the site stays accurate with no manual work.
 * Add or remove feeds here. No API keys needed.
 */
export type NewsItem = { title: string; url: string; date: string; source: string };

/**
 * OFFICIAL SOURCES ONLY. Each feed is published by the tool's or company's own team
 * (their GitHub release page or their own blog). No news aggregators, no third-party blogs.
 * `host` is the only domain a link from that feed may point to; anything else is dropped.
 */
export const feeds: { source: string; url: string; host: string; prefix?: string; max: number }[] = [
  // Testing tools
  { source: 'Playwright (Microsoft)', url: 'https://github.com/microsoft/playwright/releases.atom', host: 'github.com', prefix: 'Playwright', max: 8 },
  { source: 'Playwright MCP (Microsoft)', url: 'https://github.com/microsoft/playwright-mcp/releases.atom', host: 'github.com', prefix: 'Playwright MCP', max: 8 },
  { source: 'Selenium', url: 'https://github.com/SeleniumHQ/selenium/releases.atom', host: 'github.com', prefix: 'Selenium', max: 8 },
  { source: 'Cucumber', url: 'https://github.com/cucumber/cucumber-jvm/releases.atom', host: 'github.com', prefix: 'Cucumber JVM', max: 8 },
  { source: 'Rest Assured', url: 'https://github.com/rest-assured/rest-assured/releases.atom', host: 'github.com', prefix: 'Rest Assured', max: 8 },
  // AI: official vendor channels only
  { source: 'Anthropic (Claude Code)', url: 'https://github.com/anthropics/claude-code/releases.atom', host: 'github.com', prefix: 'Claude Code', max: 8 },
  { source: 'Model Context Protocol', url: 'https://github.com/modelcontextprotocol/modelcontextprotocol/releases.atom', host: 'github.com', prefix: 'MCP specification', max: 8 },
  { source: 'OpenAI', url: 'https://openai.com/news/rss.xml', host: 'openai.com', max: 8 },
  { source: 'Google AI', url: 'https://blog.google/technology/ai/rss/', host: 'blog.google', max: 8 },
  { source: 'GitHub Changelog', url: 'https://github.blog/changelog/feed/', host: 'github.blog', max: 8 },
];

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const tag = (block: string, name: string) => block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'))?.[1] ?? '';

/** Parses RSS 2.0 <item> and Atom <entry> elements. */
export function parseFeed(xml: string, feed: { source: string; host: string; prefix?: string; max: number }): NewsItem[] {
  const blocks = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi) ?? [];
  const out: NewsItem[] = [];
  for (const b of blocks) {
    let title = decode(tag(b, 'title'));
    const url = decode(tag(b, 'link')) || b.match(/<link[^>]*href="([^"]+)"/i)?.[1] || '';
    const raw = decode(tag(b, 'pubDate') || tag(b, 'updated') || tag(b, 'published'));
    const d = new Date(raw);
    if (!title || !/^https?:\/\//.test(url) || Number.isNaN(d.getTime())) continue;
    const source = feed.source;
    let host = '';
    try { host = new URL(url).hostname; } catch { continue; }
    if (host !== feed.host) continue; // only links to the official publisher's own site
    if (feed.prefix && !title.toLowerCase().includes(feed.prefix.toLowerCase().split(' ')[0])) {
      title = `${feed.prefix} ${title} released`;
    }
    out.push({ title, url, date: d.toISOString(), source });
    if (out.length >= feed.max) break;
  }
  return out;
}

/** Headlines older than this are dropped. */
export const NEWS_WINDOW_MS = 1000 * 60 * 60 * 24 * 7;

export async function fetchNews(timeoutMs = 6000): Promise<NewsItem[]> {
  const results = await Promise.allSettled(
    feeds.map(async (f) => {
      const res = await fetch(f.url, {
        headers: { 'user-agent': 'qatechlabs-news/1.0 (+https://www.qatechlabs.com)', accept: 'application/rss+xml, application/atom+xml, text/xml' },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!res.ok) throw new Error(`${f.source} ${res.status}`);
      return parseFeed(await res.text(), f);
    }),
  );
  const seen = new Set<string>();
  return results
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .filter((n) => Date.now() - new Date(n.date).getTime() < NEWS_WINDOW_MS) // the past week only
    .filter((n) => (seen.has(n.title.toLowerCase()) ? false : (seen.add(n.title.toLowerCase()), true)))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 40);
}
