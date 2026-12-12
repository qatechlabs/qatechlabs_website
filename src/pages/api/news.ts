import type { APIRoute } from 'astro';
import { fetchNews } from '../../lib/news';
import { radar } from '../../data/radar';

export const prerender = false;

/** QA and AI headlines from the past 7 days. Cached at Vercel's edge for an hour so the last-24-hours group stays right. */
export const GET: APIRoute = async () => {
  let items = await fetchNews().catch(() => []);
  const live = items.length > 0;
  if (!live) items = radar.map((r) => ({ title: r.title, url: '/radar', date: new Date(r.date).toISOString(), source: r.tag }));
  return new Response(JSON.stringify({ updated: new Date().toISOString(), live, items }), {
    headers: {
      'content-type': 'application/json',
      // Browser: 10 minutes. Vercel CDN: 1 hour, then refreshed in the background.
      'cache-control': 'public, max-age=600',
      'cdn-cache-control': live ? 'public, s-maxage=3600, stale-while-revalidate=3600' : 'public, s-maxage=600',
    },
  });
};
