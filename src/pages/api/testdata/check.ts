/** POST /api/testdata/check  Body: { key }  ->  { ok, plan, expires } for a valid, unexpired Pro key. */
import type { APIRoute } from 'astro';
import { json } from '../../../lib/razorpay';
import { licenceSecret, readLicence } from '../../../lib/license';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const secret = licenceSecret();
  if (!secret) return json({ ok: false, error: 'not_configured' }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'bad_request' }, 400); }
  const lic = readLicence(secret, String(body.key ?? '').slice(0, 600));
  if (!lic) return json({ ok: false, error: 'invalid_or_expired' }, 200);
  return json({ ok: true, plan: lic.p, expires: new Date(lic.e).toISOString() });
};
