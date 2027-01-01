/**
 * GET /api/offers
 * { offers: { [course or bundle id]: { fee, regular, part, balance, left, total } } } for items with an early-bird
 * seat left right now. Anything missing sells at its normal fee. Cached for a minute; checkout always counts again.
 */
import type { APIRoute } from 'astro';
import { liveOffers, publicQuote } from '../../lib/quote';
import { json } from '../../lib/razorpay';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  try {
    const offers = Object.fromEntries(Object.entries(await liveOffers()).map(([id, q]) => [id, publicQuote(q)]));
    const res = json({ offers });
    if (!url.searchParams.has('now')) res.headers.set('cache-control', 'public, max-age=0, s-maxage=60');
    return res;
  } catch (err) {
    console.error(err);
    return json({ error: 'unavailable' }, 503);
  }
};
