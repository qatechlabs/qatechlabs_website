/** WhatsApp alert to Karthik for a successful payment, shared by /api/razorpay/verify and /api/razorpay/webhook. */
import { sendLeadWhatsApp, whatsappConfig } from './whatsapp';

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;

/** RAZORPAY_WEBHOOK_SECRET: the secret typed into Razorpay Dashboard, Webhooks. When set, only the webhook alerts. */
export const webhookSecret = () => env('RAZORPAY_WEBHOOK_SECRET');

const seen = new Set<string>(); // one alert per payment per function instance (Razorpay may retry a webhook)

/**
 * WhatsApp alert to Karthik for a successful payment. Uses WHATSAPP_PAYMENT_TEMPLATE (approved
 * template, 6 variables: name, phone, email, item, amount, payment details) when set; otherwise the
 * payment-alert template WHATSAPP_TEMPLATE with fields that say clearly the payment was received.
 */
export async function alertPaid(order: { notes?: Record<string, string>; amount?: number; amount_paid?: number }, paymentId: string) {
  const cfg = whatsappConfig();
  if (!cfg || seen.has(paymentId)) return;
  seen.add(paymentId);
  const n = order.notes ?? {};
  const paise = order.amount_paid || order.amount || 0;
  const amount = paise ? `Rs ${(paise / 100).toLocaleString('en-IN')}` : '-';
  const details = [
    n.plan === 'part' ? `60% part payment, balance due Rs ${Number(n.balance_due || 0).toLocaleString('en-IN')}` : 'Paid in full',
    `Razorpay payment ${paymentId}`,
    ...(n.agreement_id ? [`Agreement ${n.agreement_id} signed`] : []),
  ].join('. ');
  const tpl = env('WHATSAPP_PAYMENT_TEMPLATE');
  await sendLeadWhatsApp(
    cfg,
    { name: `PAYMENT RECEIVED (successful) from ${n.name ?? ''}`, phone: n.phone ?? '', email: n.email ?? '', item: n.item ?? n.item_id ?? '', amount: `${amount} PAID`, reason: `Payment successful. ${details}` },
    'Payment received on qatechlabs.com',
    tpl ? { name: tpl, params: [n.name ?? '', n.phone ?? '', n.email ?? '', n.item ?? n.item_id ?? '', amount, details] } : undefined,
  );
}
