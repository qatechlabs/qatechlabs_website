/**
 * GET /api/offers
 * { offers: { [course or bundle id]: { fee, regular, part, balance, left, total } }, full: [course id] }
 * `offers`: items with an early-bird seat left right now. `full`: courses whose open batch has no seat left. Anything missing sells at its normal fee. Cached for a minute; checkout always counts again.
 */
import type { APIRoute } from 'astro';
import { liveOffers, publicQuote } from '../../lib/quote';
import { json } from '../../lib/razorpay';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  try {
    const live = await liveOffers();
    const offers = Object.fromEntries(Object.entries(live.offers).map(([id, q]) => [id, publicQuote(q)]));
    const res = json({ offers, full: live.full });
    if (!url.searchParams.has('now')) res.headers.set('cache-control', 'public, max-age=0, s-maxage=60');
    return res;
  } catch (err) {
    console.error(err);
    return json({ error: 'unavailable' }, 503);
  }
};
