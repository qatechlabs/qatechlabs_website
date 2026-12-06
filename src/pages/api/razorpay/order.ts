/**
 * POST /api/razorpay/order
 * Body: { kind: 'course' | 'resource' | 'pro', id, name, email, phone, plan?: 'full' | 'part' }
 * For kind 'pro', id is a Test Data Pro plan key from src/config/testdata-pro.ts.
 * plan 'part' (courses only) charges the upfront share (60%) now; the balance is collected later.
 * (older clients may send { course } instead of kind/id)
 * Creates a Razorpay order. The amount always comes from the content files on
 * the server, never from the browser.
 */
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { createOrder, json, razorpayKeys } from '../../../lib/razorpay';
import { upfrontAmount, balanceAmount } from '../../../config/site';
import { PRO_PLANS, isProPlan } from '../../../config/testdata-pro';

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

  const kind = body.kind === 'resource' ? 'resource' : body.kind === 'pro' ? 'pro' : 'course';
  const id = clean(body.id ?? body.course, 80);
  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone, 20);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^[+\d][\d\s-]{6,18}$/.test(phone)) {
    return json({ error: 'invalid_details' }, 400);
  }

  let title: string, price: number;
  let plan: 'full' | 'part' = 'full';
  if (kind === 'course') {
    const course = id ? await getEntry('courses', id) : undefined;
    if (!course) return json({ error: 'unknown_item' }, 404);
    title = course.data.title;
    price = course.data.price;
    if (body.plan === 'part') plan = 'part';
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
    const label = plan === 'part' ? `${title} (60% at enrolment)` : title;
    const order = await createOrder(keys, {
      amount: Math.round(charge * 100),
      receipt: `${id}-${Date.now()}`.slice(0, 40),
      notes: {
        kind, item_id: id, item: label.slice(0, 250), name, email, phone, plan,
        ...(plan === 'part' ? { course_fee: String(price), balance_due: String(balanceAmount(price)) } : {}),
      },
    });
    return json({ keyId: keys.keyId, orderId: order.id, amount: order.amount, currency: order.currency, title: label, plan });
  } catch (err) {
    console.error(err);
    return json({ error: 'order_failed' }, 502);
  }
};
