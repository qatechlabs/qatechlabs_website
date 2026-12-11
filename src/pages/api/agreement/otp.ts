/**
 * POST /api/agreement/otp
 * Body: { course, name, email, phone, channel?: 'whatsapp' | 'email' }
 * Sends a 6-digit code for signing the enrolment agreement and returns { otp: true, token, channel }.
 * Returns { otp: false } when no OTP channel is configured (the agreement is then accepted without a code).
 */
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { json } from '../../../lib/razorpay';
import { OTP_TTL_MS, agreementSecret, clientIp, hashCode, limited, newCode, normPhone, otpChannels, sendEmail, sendOtpWhatsApp, signToken } from '../../../lib/agreement';

export const prerender = false;

const clean = (v: unknown, max = 120) => String(v ?? '').trim().slice(0, max);

export const POST: APIRoute = async ({ request }) => {
  const secret = agreementSecret();
  if (!secret) return json({ error: 'not_configured' }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const course = clean(body.course, 80), name = clean(body.name), email = clean(body.email).toLowerCase(), phone = clean(body.phone, 20);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^[+\d][\d\s-]{6,18}$/.test(phone)) return json({ error: 'invalid_details' }, 400);
  if (!course || !(await getEntry('courses', course))) return json({ error: 'unknown_item' }, 404);

  const ch = otpChannels();
  if (!ch.whatsapp && !ch.email) return json({ otp: false });
  const channel = body.channel === 'email' && ch.email ? 'email' : ch.whatsapp ? 'whatsapp' : 'email';
  const to = channel === 'email' ? email : normPhone(phone);
  if (limited(`send:${to}`, 3, 15 * 60 * 1000) || limited(`ip:${clientIp(request)}`, 10, 15 * 60 * 1000)) return json({ error: 'too_many' }, 429);

  const code = newCode(), n = crypto.randomUUID();
  try {
    if (channel === 'whatsapp') await sendOtpWhatsApp(phone, code);
    else await sendEmail(email, `${code} is your QA Tech Labs enrolment code`, `Your code to sign the QA Tech Labs enrolment agreement is ${code}.\n\nIt expires in 10 minutes. If you did not ask for it, ignore this email.`);
  } catch (err) {
    console.error(err);
    return json({ error: 'send_failed', channel }, 502);
  }
  const token = signToken(secret, 'otp', { exp: Date.now() + OTP_TTL_MS, n, h: hashCode(secret, code, n), e: email, p: normPhone(phone), c: course, ch: channel });
  return json({ otp: true, token, channel, other: channel === 'whatsapp' ? ch.email : ch.whatsapp });
};
