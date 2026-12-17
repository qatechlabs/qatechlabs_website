/**
 * Enrolment agreement acceptance (server-only, uses node:crypto). No database:
 * every step hands the browser a signed token that the next step checks.
 *
 *  1. /api/agreement/otp     sends a 6-digit code and returns an OTP token that holds only a hash of the code.
 *  2. /api/agreement/accept  checks the ticks, typed name and code, and returns an acceptance token.
 *  3. /api/razorpay/order    requires a matching acceptance token for courses and copies its record into
 *                            the Razorpay order notes, which Razorpay keeps with the payment for good.
 *
 * OTP is sent by WhatsApp (an approved Meta "Authentication" template) and/or email (Resend), whichever is
 * configured. With neither, acceptance still works by ticks + typed full name, and is recorded as otp "none".
 *   AGREEMENT_SECRET       optional; signing secret (falls back to RAZORPAY_KEY_SECRET)
 *   WHATSAPP_OTP_TEMPLATE  name of an approved Authentication template with a copy-code button
 *   RESEND_API_KEY, OTP_FROM_EMAIL  e.g. "QA Tech Labs <no-reply@qatechlabs.com>" on a verified domain
 */
import { normPhone } from './agreement-token';
import { whatsappConfig } from './whatsapp';

const env = (k: string) => (import.meta.env?.[k] ?? process.env[k]) as string | undefined;

/** Change when the agreement wording changes; it is stored with every acceptance. */
export const AGREEMENT_VERSION = '2026-12-09.2';
/** The ticks the student must give, in order. Ids are stored; wording is in AgreementTerms.astro. */
export const REQUIRED_TICKS = ['payment', 'refund', 'makeup', 'recordings', 'declaration'] as const;
export const OTP_TTL_MS = 10 * 60 * 1000;
export const ACCEPT_TTL_MS = 2 * 60 * 60 * 1000;

export const agreementSecret = () => env('AGREEMENT_SECRET') || env('RAZORPAY_KEY_SECRET') || '';

export * from './agreement-token';

export const otpChannels = () => ({
  whatsapp: Boolean(whatsappConfig() && env('WHATSAPP_OTP_TEMPLATE')),
  email: Boolean(env('RESEND_API_KEY') && env('OTP_FROM_EMAIL')),
});

/** Sends the code on WhatsApp (authentication template) to the student's number. */
export async function sendOtpWhatsApp(phone: string, code: string) {
  const cfg = whatsappConfig();
  const template = env('WHATSAPP_OTP_TEMPLATE');
  if (!cfg || !template) throw new Error('whatsapp_otp_not_configured');
  const res = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.phoneId)}/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.token}` },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: normPhone(phone),
      type: 'template',
      template: {
        name: template,
        language: { code: cfg.lang },
        components: [
          { type: 'body', parameters: [{ type: 'text', text: code }] },
          { type: 'button', sub_type: 'url', index: '0', parameters: [{ type: 'text', text: code }] },
        ],
      },
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`WhatsApp OTP failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
}

/** Sends an email through Resend. Used for the OTP, the student's copy and the owner's proof copy of the acceptance. */
export async function sendEmail(to: string, subject: string, text: string, replyTo = 'support@qatechlabs.com') {
  const key = env('RESEND_API_KEY'), from = env('OTP_FROM_EMAIL');
  if (!key || !from) throw new Error('email_not_configured');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: [to], subject, text, reply_to: replyTo }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Email failed (${res.status}): ${(await res.text().catch(() => '')).slice(0, 300)}`);
}

/** Small per-instance limiter (best effort on serverless) for OTP sends and code attempts. */
const hits = new Map<string, number[]>();
export function limited(key: string, max: number, windowMs: number, now = Date.now()) {
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

export const clientIp = (request: Request) =>
  (request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || '').trim().slice(0, 45);
