import type { APIRoute } from 'astro';
import { buildKnowledge } from '../lib/knowledge';

export const prerender = true;
/** Everything the Library search can answer, fetched once by /library and searched in the browser. */
export const GET: APIRoute = async () => new Response(JSON.stringify(await buildKnowledge()), { headers: { 'content-type': 'application/json; charset=utf-8' } });
