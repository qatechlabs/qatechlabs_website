/** Server-only: turns a Razorpay payment for Test Data Pro into a licence key. */
import { fetchOrder, fetchPayment } from './razorpay';
import { expiryFrom, signLicence } from './license';
import { PRO_PLANS, isProPlan } from '../config/testdata-pro';

type Keys = { keyId: string; keySecret: string };

/**
 * Looks the payment up with Razorpay and returns a key if it paid for a Pro plan.
 * With `email`, the payment's email (or the order's) must match it (used for key recovery).
 */
export async function licenceForPayment(keys: Keys, secret: string, paymentId: string, email?: string) {
  const payment = await fetchPayment(keys, paymentId);
  if (payment.status !== 'captured' && payment.status !== 'authorized') return null;
  const order = await fetchOrder(keys, payment.order_id);
  const plan = order.notes?.item_id;
  if (order.notes?.kind !== 'pro' || !isProPlan(plan)) return null;
  const buyer = (order.notes.email || payment.email || '').toLowerCase();
  if (email !== undefined && buyer !== email.trim().toLowerCase()) return null;
  const e = expiryFrom(payment.created_at, PRO_PLANS[plan].days);
  return { key: signLicence(secret, { p: plan, m: buyer, i: payment.id, e }), plan, expires: new Date(e).toISOString() };
}
