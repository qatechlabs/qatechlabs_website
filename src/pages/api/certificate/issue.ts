/**
 * POST /api/certificate/issue  { key, name, course, date }
 * Owner only: creates a signed certificate link for a student who finished a course. Nothing is stored;
 * the link itself carries the certificate. Needs CERTIFICATE_SECRET and CERTIFICATE_ADMIN_KEY.
 */
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { certificateAdminKey, certificateSecret, signCertificate, readCertificate, certificateId, verifyUrl, cleanName, sameKey } from '../../../lib/certificate';
import { limited, clientIp } from '../../../lib/agreement';

export const prerender = false;
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request }) => {
  const secret = certificateSecret(), admin = certificateAdminKey();
  if (!secret || !admin) return json({ error: 'not_configured' }, 503);
  if (limited(`cert:${clientIp(request)}`, 20, 15 * 60 * 1000)) return json({ error: 'too_many' }, 429);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  if (!sameKey(body.key, admin)) return json({ error: 'wrong_key' }, 401);

  const name = cleanName(body.name), date = String(body.date ?? ''), slug = String(body.course ?? '').slice(0, 80);
  const course = slug ? await getEntry('courses', slug) : undefined;
  if (name.length < 2) return json({ error: 'name_needed' }, 400);
  if (!course) return json({ error: 'unknown_course' }, 404);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || Date.parse(date) > Date.now() + 86400000) return json({ error: 'bad_date' }, 400);

  const token = signCertificate(secret, { n: name, c: slug, t: course.data.shortTitle ?? course.data.title, h: course.data.hours, s: course.data.sessions, d: date });
  const cert = readCertificate(secret, token)!;
  return json({ id: certificateId(token, cert), token, url: verifyUrl(token), pdf: `/api/certificate/pdf?c=${token}`, name: cert.n, course: cert.t });
};
