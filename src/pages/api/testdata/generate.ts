/**
 * GET or POST /api/testdata/generate   (Test Data Pro)
 * Key: header "Authorization: Bearer <key>" (or "x-api-key", or ?key=).
 * Options (query string or JSON body): rows (1-1000, default 10), fields (comma list or array,
 * default all), seed (number, optional), format (json | csv | sql, default json), table (for sql).
 */
import type { APIRoute } from 'astro';
import { json } from '../../../lib/razorpay';
import { licenceSecret, readLicence } from '../../../lib/license';
import { FIELDS, generate, isField, toCsv, toJson, toSql, type Field } from '../../../lib/testdata/india';
import { API_MAX_ROWS } from '../../../config/testdata-pro';

export const prerender = false;

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, x-api-key, content-type' };

async function handle(request: Request, url: URL) {
  const secret = licenceSecret();
  if (!secret) return json({ error: 'not_configured' }, 503);
  let body: Record<string, unknown> = {};
  if (request.method === 'POST') { try { body = await request.json(); } catch { body = {}; } }
  const opt = (k: string) => body[k] ?? url.searchParams.get(k) ?? undefined;

  const auth = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? request.headers.get('x-api-key') ?? String(opt('key') ?? '');
  const lic = readLicence(secret, auth);
  if (!lic) return new Response(JSON.stringify({ error: 'invalid_or_expired_key', help: 'https://www.qatechlabs.com/tools/test-data-pro' }), { status: 401, headers: { 'content-type': 'application/json', ...cors } });

  const raw = opt('fields');
  const list = (Array.isArray(raw) ? raw.map(String) : raw ? String(raw).split(',') : Object.keys(FIELDS)).map((f) => f.trim());
  const bad = list.filter((f) => !isField(f));
  if (bad.length) return json({ error: 'unknown_fields', fields: bad, allowed: Object.keys(FIELDS) }, 400);
  const fields = list as Field[];
  const rows = Number(opt('rows') ?? 10);
  const seedRaw = opt('seed');
  const seed = seedRaw !== undefined && seedRaw !== '' && Number.isFinite(Number(seedRaw)) ? Number(seedRaw) : Math.floor(Math.random() * 2 ** 31);
  const data = generate(rows, fields, seed, API_MAX_ROWS);
  const format = String(opt('format') ?? 'json');
  const headers = { ...cors, 'cache-control': 'no-store', 'x-seed': String(seed) };
  if (format === 'csv') return new Response(toCsv(data, fields), { headers: { ...headers, 'content-type': 'text/csv; charset=utf-8' } });
  if (format === 'sql') return new Response(toSql(data, fields, String(opt('table') ?? 'test_users')), { headers: { ...headers, 'content-type': 'application/sql; charset=utf-8' } });
  return new Response(toJson(data), { headers: { ...headers, 'content-type': 'application/json' } });
}

export const GET: APIRoute = ({ request, url }) => handle(request, url);
export const POST: APIRoute = ({ request, url }) => handle(request, url);
export const OPTIONS: APIRoute = () => new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'GET, POST, OPTIONS' } });
