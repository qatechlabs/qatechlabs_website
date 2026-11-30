import type { APIRoute } from 'astro';
import { fetchNews } from '../../lib/news';
import { radar } from '../../data/radar';

export const prerender = false;

/** Latest QA and AI headlines. Cached at Vercel's edge for 24 hours, so it refreshes daily. */
export const GET: APIRoute = async () => {
  let items = await fetchNews().catch(() => []);
  const live = items.length > 0;
  if (!live) items = radar.map((r) => ({ title: r.title, url: '/radar', date: new Date(r.date).toISOString(), source: r.tag }));
  return new Response(JSON.stringify({ updated: new Date().toISOString(), live, items }), {
    headers: {
      'content-type': 'application/json',
      // Browser: 1 hour. Vercel CDN: 24 hours, then refreshed in the background.
      'cache-control': 'public, max-age=3600',
      'cdn-cache-control': live ? 'public, s-maxage=86400, stale-while-revalidate=86400' : 'public, s-maxage=600',
    },
  });
};
