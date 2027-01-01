/**
 * POST /api/razorpay/order
 * Body: { kind: 'course' | 'resource' | 'pro' | 'masking', id, name, email, phone, plan?: 'full' | 'part', company? }
 * For kind 'pro', id is a Test Data Pro plan key from src/config/testdata-pro.ts.
 * For kind 'masking', id is a plan key from src/config/masking.ts and company goes on the licence.
 * plan 'part' (courses only) charges the upfront share (60%) now; the balance is collected later.
 * (older clients may send { course } instead of kind/id)
 * Courses also need { agreement }: the signed acceptance from /api/agreement/accept for the same
 * course, email and phone. Its ID, version, time, IP and OTP channel go into the order notes.
 * The fee is counted again here: if it is no longer the one the student signed for, no order is made (409 fee_changed).
 * Creates a Razorpay order. The amount always comes from the content files and
 * src/config/site.ts on the server, never from the browser.
 */
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { createOrder, json, razorpayKeys } from '../../../lib/razorpay';
import { upfrontAmount, balanceAmount } from '../../../config/site';
import { PRO_PLANS, isProPlan } from '../../../config/testdata-pro';
import { MASKING_PLANS, isMaskingPlan } from '../../../config/masking';
import { maskingPrivateKey } from '../../../lib/masking-key';
import { enrolItem, feeChanged, quoteFor } from '../../../lib/quote';
import { agreementSecret, normPhone, readToken, type Acceptance } from '../../../lib/agreement';

export const prerender = false;

const clean = (v: unknown, max = 120) => String(v ?? '').trim().slice(0, max);

export const POST: APIRoute = async ({ request }) => {
  const keys = razorpayKeys();
  if (!keys) return json({ error: 'not_configured' }, 503);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }

  const kind = body.kind === 'resource' ? 'resource' : body.kind === 'pro' ? 'pro' : body.kind === 'masking' ? 'masking' : 'course';
  const id = clean(body.id ?? body.course, 80);
  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone, 20);
  const company = clean(body.company, 80);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^[+\d][\d\s-]{6,18}$/.test(phone)) {
    return json({ error: 'invalid_details' }, 400);
  }

  let title: string, price: number;
  let plan: 'full' | 'part' = 'full';
  let agreement: Record<string, string> = {};
  let batch = '', early = false;
  if (kind === 'course') {
    const course = await enrolItem(id);
    if (!course) return json({ error: 'unknown_item' }, 404);
    title = course.title;
    if (body.plan === 'part') plan = 'part';
    const acc = readToken<Acceptance>(agreementSecret(), 'acc', body.agreement);
    if (!acc || acc.c !== id || acc.e !== email.toLowerCase() || acc.p !== normPhone(phone)) return json({ error: 'agreement_required' }, 400);
    let quote;
    try { quote = await quoteFor(id); } catch (err) { console.error(err); return json({ error: 'order_failed' }, 502); }
    if (!quote) return json({ error: 'offer_ended' }, 409);
    if (quote.full) return json({ error: 'batch_full' }, 409);
    if (acc.fee !== quote.fee) return json(feeChanged(quote), 409);
    price = quote.fee;
    early = Boolean(quote.early);
    batch = quote.batchIds.join(',');
    agreement = { agreement_id: acc.id, agreement_v: acc.v, agreement_at: acc.at, agreement_ip: acc.ip.slice(0, 45), agreement_otp: acc.otp };
  } else if (kind === 'masking') {
    if (!isMaskingPlan(id)) return json({ error: 'unknown_item' }, 404);
    if (!company) return json({ error: 'invalid_details' }, 400);
    // Never take money for a licence we can't issue: the signing key must be configured.
    if (!maskingPrivateKey()) return json({ error: 'not_configured' }, 503);
    title = MASKING_PLANS[id].title;
    price = MASKING_PLANS[id].price;
  } else if (kind === 'pro') {
    if (!isProPlan(id)) return json({ error: 'unknown_item' }, 404);
    title = PRO_PLANS[id].title;
    price = PRO_PLANS[id].price;
  } else {
    const res = id ? await getEntry('resources', id) : undefined;
    if (!res || res.data.access !== 'paid' || !res.data.price) return json({ error: 'unknown_item' }, 404);
    title = res.data.title;
    price = res.data.price;
  }

  try {
    const charge = plan === 'part' ? upfrontAmount(price) : price;
    const extra = [...(early ? ['early bird'] : []), ...(plan === 'part' ? ['60% at enrolment'] : [])].join(', ');
    const label = extra ? `${title} (${extra})` : title;
    const order = await createOrder(keys, {
      amount: Math.round(charge * 100),
      receipt: `${id}-${Date.now()}`.slice(0, 40),
      // Razorpay allows at most 15 notes; a part payment for a batch uses all 15.
      notes: {
        kind, item_id: id, item: label.slice(0, 250), name, email, phone, plan,
        ...(kind === 'masking' ? { company } : {}),
        ...(plan === 'part' ? { course_fee: String(price), balance_due: String(balanceAmount(price)) } : {}),
        ...agreement,
        ...(batch ? { batch } : {}), // how the early-bird seats are counted
      },
    });
    return json({ keyId: keys.keyId, orderId: order.id, amount: order.amount, currency: order.currency, title: label, plan });
  } catch (err) {
    console.error(err);
    return json({ error: 'order_failed' }, 502);
  }
};
