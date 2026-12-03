/** Form actions from /admin/leads: change status, add a note, clear "needs you", change AI mode. */
import type { APIRoute } from 'astro';
import { isAdmin } from '../../../lib/admin-auth';
import { leadsApi, sendText } from '../../../lib/whatsapp';
import { logTimingChanges } from '../../../lib/lead-flow';
import { batchByKey, parseIst } from '../../../lib/schedule';
import { MODES, addMsg, getLead, isStatus, saveLead, setMode, setStatus, type Mode } from '../../../lib/leadstore';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!isAdmin(cookies)) return new Response('Unauthorized', { status: 401 });
  const f = await request.formData();
  const action = String(f.get('action') ?? '');
  const back = `/admin/leads${f.get('back') ? `?${String(f.get('back'))}` : ''}`;

  if (action === 'mode') {
    const m = String(f.get('mode')) as Mode;
    if (m in MODES) await setMode(m);
    return redirect(back, 303);
  }
  const lead = await getLead(String(f.get('phone') ?? ''));
  if (!lead) return redirect(back, 303);
  if (action === 'status') {
    const s = String(f.get('status'));
    if (isStatus(s)) {
      await setStatus(lead, s, 'karthik');
      if (s === 'enrolled_full') lead.balanceDue = 0;
    }
  } else if (action === 'timing') {
    const before = { demoAt: lead.demoAt, batch: lead.batch, sessionTiming: lead.sessionTiming };
    const demo = String(f.get('demoAt') ?? '');
    const t = parseIst(demo);
    lead.demoAt = Number.isFinite(t) ? t : demo ? lead.demoAt : undefined;
    if (lead.demoAt && lead.demoAt !== before.demoAt && !['demo_done', 'enrolled_partial', 'enrolled_full'].includes(lead.status)) await setStatus(lead, 'demo_scheduled', 'karthik');
    const b = String(f.get('batch') ?? '');
    lead.batch = batchByKey(b) ? b : undefined;
    lead.sessionTiming = String(f.get('sessionTiming') ?? '').trim().slice(0, 200) || undefined;
    await logTimingChanges(lead, before, 'set by Karthik');
  } else if (action === 'note') {
    lead.notes = String(f.get('notes') ?? '').slice(0, 1000);
  } else if (action === 'send') {
    // Karthik replies from the leads page. WhatsApp only delivers this within 24 h of the student's last message.
    const text = String(f.get('text') ?? '').trim().slice(0, 4000);
    const api = leadsApi();
    if (text && api) {
      try {
        await sendText(api, lead.phone, text);
        await addMsg(lead.phone, { from: 'karthik', text, at: Date.now() });
        lead.lastOwnerAt = Date.now();
        lead.needsKarthik = false;
      } catch (err) {
        console.error(err);
        await saveLead(lead);
        return redirect(`${back}${back.includes('?') ? '&' : '?'}sendError=1#chat`, 303);
      }
    }
  } else if (action === 'done') {
    lead.needsKarthik = false;
    lead.handoffReason = undefined;
  }
  await saveLead(lead);
  return redirect(action === 'send' ? `${back}#chat` : back, 303);
};
