/**
 * POST /api/agreement/accept
 * Body: { course, name, email, phone, typedName, ticks: string[], fee, token?, code? }
 * `fee` is the total fee on the student's screen. If it is no longer the fee (an early-bird seat went, or one
 * opened up), nothing is signed: it answers 409 fee_changed with the current quote so the student can look again.
 * Checks every required tick, that the typed name matches the name given, and the OTP (when one was sent).
 * Returns { ok: true, id, acceptance } where acceptance is a signed token that /api/razorpay/order requires.
 */
import type { APIRoute } from 'astro';
import { json } from '../../../lib/razorpay';
import { enrolItem, feeChanged, quoteFor } from '../../../lib/quote';
import {
  ACCEPT_TTL_MS, AGREEMENT_VERSION, REQUIRED_TICKS, agreementSecret, clientIp, hashCode, limited, newId,
  normName, normPhone, otpChannels, readToken, sendEmail, signToken, type OtpToken,
} from '../../../lib/agreement';
import { formatPrice, site } from '../../../config/site';
import { agreementTicks, ownerCopy } from '../../../lib/agreement-copy';

export const prerender = false;

const clean = (v: unknown, max = 120) => String(v ?? '').trim().slice(0, max);

export const POST: APIRoute = async ({ request }) => {
  const secret = agreementSecret();
  if (!secret) return json({ error: 'not_configured' }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const course = clean(body.course, 80), name = clean(body.name), email = clean(body.email).toLowerCase(), phone = clean(body.phone, 20);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^[+\d][\d\s-]{6,18}$/.test(phone)) return json({ error: 'invalid_details' }, 400);
  const entry = await enrolItem(course);
  if (!entry) return json({ error: 'unknown_item' }, 404);

  const ticks = Array.isArray(body.ticks) ? body.ticks.map(String) : [];
  if (!REQUIRED_TICKS.every((t) => ticks.includes(t))) return json({ error: 'ticks_missing' }, 400);
  if (normName(clean(body.typedName)) !== normName(name) || !normName(name)) return json({ error: 'name_mismatch' }, 400);

  let quote;
  try { quote = await quoteFor(course); } catch (err) { console.error(err); return json({ error: 'fee_unavailable' }, 503); }
  if (!quote) return json({ error: 'offer_ended' }, 409);
  if (quote.full) return json({ error: 'batch_full' }, 409);
  if (Number(body.fee) !== quote.fee) return json(feeChanged(quote), 409);

  let otp = 'none';
  const ch = otpChannels();
  if (ch.whatsapp || ch.email) {
    const t = readToken<OtpToken>(secret, 'otp', body.token);
    if (!t) return json({ error: 'otp_expired' }, 400);
    if (t.e !== email || t.p !== normPhone(phone) || t.c !== course) return json({ error: 'otp_mismatch' }, 400);
    if (limited(`try:${t.n}`, 5, 15 * 60 * 1000)) return json({ error: 'too_many' }, 429);
    const code = clean(body.code, 10).replace(/\D/g, '');
    if (code.length !== 6 || hashCode(secret, code, t.n) !== t.h) return json({ error: 'otp_wrong' }, 400);
    otp = t.ch;
  }

  const at = new Date().toISOString();
  const record = {
    exp: Date.now() + ACCEPT_TTL_MS, id: newId(), v: AGREEMENT_VERSION, c: course, nm: name, e: email, p: normPhone(phone),
    at, ip: clientIp(request), ua: clean(request.headers.get('user-agent'), 160), otp, fee: quote.fee,
  };
  // The log line is a backup copy; the durable record is the Razorpay order notes and the student's email.
  console.log('agreement_accepted', JSON.stringify({ ...record, exp: undefined, ticks: REQUIRED_TICKS }));
  const feeText = `${formatPrice(quote.fee)}${quote.early ? ` (early bird, normal fee ${formatPrice(quote.regular)})` : ''}`;
  const emails: Promise<unknown>[] = [];
  if (ch.email) {
    const ist = new Date(at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    emails.push(sendEmail(email, `Your QA Tech Labs enrolment agreement (${record.id})`,
      `Hi ${name},\n\nYou accepted the QA Tech Labs student enrolment agreement for ${entry.title}.\n\nAgreement ID: ${record.id}\nVersion: ${AGREEMENT_VERSION}\nTotal fee: ${feeText}\nAccepted: ${ist} IST\nConfirmed by: ${otp === 'none' ? 'typed name' : `code sent by ${otp}`}\n\nRead it any time: ${site.url}/enrolment-agreement\n\nKey points: full refund if you ask in writing before the third live session; after that, no refund if you leave for your own reasons. The exceptions (serious illness, us not delivering the course, and bundle courses that have not started) are in term 3 of the agreement. Your seat is confirmed once your payment succeeds.\n\nQA Tech Labs\n${site.email} · WhatsApp ${site.phone}`,
    ));
    // Owner's proof copy (AGREEMENT_COPY_EMAIL overrides the founder address).
    const copy = ownerCopy(record, {
      courseTitle: entry.title, fee: feeText, typedName: clean(body.typedName),
      ticks: agreementTicks(site.payments.instalment.balanceDays), agreementUrl: `${site.url}/enrolment-agreement`,
    });
    emails.push(sendEmail(process.env.AGREEMENT_COPY_EMAIL || site.founderEmail, copy.subject, copy.text, email));
  }
  // Wait for the emails (failures only logged): a serverless function may stop once it has answered.
  for (const r of await Promise.allSettled(emails)) if (r.status === 'rejected') console.error(r.reason);
  return json({ ok: true, id: record.id, acceptance: signToken(secret, 'acc', record) });
};
