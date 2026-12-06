/**
 * Licence keys for the Test Data Masking app. Server-only.
 *
 * key = "TV1." + base64url(JSON{c: company, p: plan, e: expiry ms, s: seats, i: payment id}) + "." + Ed25519 signature
 * The app checks keys offline with the matching public key, so only this server (which holds the
 * private key in TESTVAULT_LICENCE_PRIVATE_KEY) can make them. Ed25519 signatures are deterministic and
 * the expiry comes from the payment time, so the same payment always gives the same key (key recovery).
 */
import { signMaskingLicence } from './masking-key';
import { fetchOrder, fetchPayment } from './razorpay';
import { expiryFrom } from './license';
import { MASKING_PLANS, isMaskingPlan } from '../config/masking';

export { maskingPrivateKey } from './masking-key';

type Keys = { keyId: string; keySecret: string };

/**
 * Looks the payment up with Razorpay and returns a key if it paid for a masking plan.
 * With `email`, the buyer's email must match (key recovery).
 */
export async function maskingLicenceForPayment(keys: Keys, privateKeyPem: string, paymentId: string, email?: string) {
  const payment = await fetchPayment(keys, paymentId);
  if (payment.status !== 'captured' && payment.status !== 'authorized') return null;
  const order = await fetchOrder(keys, payment.order_id);
  const plan = order.notes?.item_id;
  if (order.notes?.kind !== 'masking' || !isMaskingPlan(plan)) return null;
  const buyer = (order.notes.email || payment.email || '').toLowerCase();
  if (email !== undefined && buyer !== email.trim().toLowerCase()) return null;
  const p = MASKING_PLANS[plan];
  const company = (order.notes.company || order.notes.name || 'Customer').slice(0, 80);
  const e = expiryFrom(payment.created_at, p.days);
  const key = signMaskingLicence(privateKeyPem, { c: company, p: 'team', e, s: p.seats, i: payment.id });
  return { key, plan, product: 'masking' as const, company, expires: new Date(e).toISOString() };
}
