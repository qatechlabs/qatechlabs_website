/**
 * WhatsApp webhook for the student-facing number.
 *   GET  : Meta's one-time verification (hub.challenge) when you add the webhook URL.
 *   POST : incoming messages (field "messages") and, with WhatsApp Business app coexistence,
 *          the messages Karthik sends from his phone (field "smb_message_echoes").
 * Replies run in the background (waitUntil) so WhatsApp gets its 200 straight away.
 */
import type { APIRoute } from 'astro';
import { waitUntil } from '@vercel/functions';
import { STATUSES, MODES, addMsg, firstSeen, getLead, getMsgs, getOrCreateLead, isStatus, listLeads, logEvent, redis, saveLead, setMode, setStatus, type Mode } from '../../../lib/leadstore';
import { leadLine, logTimingChanges, processLead, sessionLabel } from '../../../lib/lead-flow';
import { leadsApi, markRead, normalisePhone, sendText, validSignature } from '../../../lib/whatsapp';
import { buildSummary, dayPlan } from '../../../lib/lead-summary';
import { activeBatches, batchKey, fmtIst, istDate, parseIst } from '../../../lib/schedule';

export const prerender = false;

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;

export const GET: APIRoute = ({ url }) => {
  const token = env('WHATSAPP_VERIFY_TOKEN');
  if (token && url.searchParams.get('hub.mode') === 'subscribe' && url.searchParams.get('hub.verify_token') === token) {
    return new Response(url.searchParams.get('hub.challenge') ?? '', { status: 200 });
  }
  return new Response('forbidden', { status: 403 });
};

type WaMessage = {
  id: string; from?: string; to?: string; timestamp?: string; type: string;
  text?: { body: string }; button?: { text: string }; interactive?: { button_reply?: { title: string }; list_reply?: { title: string } };
  image?: { caption?: string }; document?: { caption?: string; filename?: string }; video?: { caption?: string };
};

function textOf(m: WaMessage) {
  switch (m.type) {
    case 'text': return m.text?.body ?? '';
    case 'button': return m.button?.text ?? '';
    case 'interactive': return m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title ?? '';
    case 'image': return `[sent a photo]${m.image?.caption ? ` ${m.image.caption}` : ''}`;
    case 'document': return `[sent a document ${m.document?.filename ?? ''}]${m.document?.caption ? ` ${m.document.caption}` : ''}`;
    case 'video': return `[sent a video]${m.video?.caption ? ` ${m.video.caption}` : ''}`;
    case 'audio': return '[sent a voice note, which you cannot listen to: ask them to type it]';
    case 'sticker': return '[sent a sticker]';
    case 'location': return '[shared a location]';
    default: return `[sent a ${m.type} message]`;
  }
}

const adminNumbers = () => (env('WHATSAPP_ADMIN_NUMBERS') ?? '').split(/[,\s]+/).map(normalisePhone).filter(Boolean);

export const POST: APIRoute = async ({ request, url }) => {
  const raw = await request.text();
  const provider = (env('WHATSAPP_LEADS_PROVIDER') || 'meta').toLowerCase();
  if (provider === '360dialog') {
    const key = env('WHATSAPP_VERIFY_TOKEN');
    if (!key || url.searchParams.get('key') !== key) return new Response('forbidden', { status: 403 });
  } else {
    const secret = env('WHATSAPP_APP_SECRET');
    if (!secret) { console.error('WHATSAPP_APP_SECRET is not set; ignoring webhook'); return new Response('not configured', { status: 503 }); }
    if (!(await validSignature(raw, request.headers.get('x-hub-signature-256'), secret))) return new Response('bad signature', { status: 401 });
  }
  if (!redis()) { console.error('Lead store (Upstash Redis) is not configured'); return new Response('ok'); }

  let body: { entry?: { changes?: { field: string; value: Record<string, unknown> }[] }[] };
  try { body = JSON.parse(raw); } catch { return new Response('bad json', { status: 400 }); }

  const jobs: Promise<unknown>[] = [];
  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const v = change.value ?? {};
      if (change.field === 'messages' && Array.isArray(v.messages)) {
        const contacts = (v.contacts as { wa_id: string; profile?: { name?: string } }[] | undefined) ?? [];
        for (const m of v.messages as WaMessage[]) {
          if (!m.from || !(await firstSeen(m.id))) continue;
          const phone = normalisePhone(m.from);
          const text = textOf(m).slice(0, 3000);
          if (adminNumbers().includes(phone)) { jobs.push(adminCommand(phone, text)); continue; }
          const profileName = contacts.find((c) => normalisePhone(c.wa_id) === phone)?.profile?.name;
          const { lead, created } = await getOrCreateLead(phone, profileName);
          lead.lastInboundAt = Date.now();
          lead.lastInboundId = m.id;
          await saveLead(lead);
          await addMsg(phone, { from: 'student', text, at: Date.now() });
          if (created) await logEvent({ type: 'new_lead', phone, at: Date.now() });
          const api = leadsApi();
          if (api) jobs.push(markRead(api, m.id));
          jobs.push(processLead(phone, m.id));
        }
      } else if (change.field === 'smb_message_echoes' && Array.isArray(v.message_echoes)) {
        // Karthik wrote in this chat from the WhatsApp Business app: record it and keep the AI quiet.
        for (const m of v.message_echoes as WaMessage[]) {
          if (!m.to || !(await firstSeen(m.id))) continue;
          const phone = normalisePhone(m.to);
          const echoText = textOf(m).slice(0, 3000);
          // Safety net in case messages sent by the AI through the API also come back as echoes.
          const recent = (await getMsgs(phone)).slice(-5);
          if (recent.some((x) => x.from === 'ai' && x.text === echoText && Date.now() - x.at < 10 * 60_000)) continue;
          const { lead } = await getOrCreateLead(phone);
          lead.lastOwnerAt = Date.now();
          lead.needsKarthik = false;
          await saveLead(lead);
          await addMsg(phone, { from: 'karthik', text: echoText, at: Date.now() });
          jobs.push(processLead(phone, null));
        }
      }
    }
  }
  if (jobs.length) waitUntil(Promise.allSettled(jobs));
  return new Response('ok');
};

/**
 * Commands Karthik can send to the business number from a number in WHATSAPP_ADMIN_NUMBERS:
 *   summary | schedule | leads | demo | batch | mode auto|busy|off | status <phone> <status> | note <phone> <text>
 *   demo <phone> <YYYY-MM-DD> <HH:MM> | demo <phone> clear | batch <phone> <number> | timing <phone> <text> | help
 */
async function adminCommand(from: string, text: string) {
  const api = leadsApi();
  if (!api) return;
  const reply = (t: string) => sendText(api, from, t);
  const [cmd = '', ...rest] = text.trim().split(/\s+/);
  const c = cmd.toLowerCase();
  const statusHelp = Object.keys(STATUSES).join(', ');

  if (c === 'summary') return reply(await buildSummary());
  if (c === 'mode' || c === 'busy') {
    const m = (c === 'busy' ? (rest[0]?.toLowerCase() === 'off' ? 'auto' : 'busy') : rest[0]?.toLowerCase()) as Mode;
    if (!(m in MODES)) return reply('Use: mode auto, mode busy or mode off');
    await setMode(m);
    return reply(`AI mode set: ${MODES[m]}`);
  }
  if (c === 'schedule') {
    const leads = await listLeads(500);
    const today = istDate(), tomorrow = istDate(Date.now() + 86400_000);
    const week = leads.filter((l) => l.demoAt && l.demoAt > Date.now() && l.demoAt < Date.now() + 8 * 86400_000).sort((a, b) => a.demoAt! - b.demoAt!);
    const custom = leads.filter((l) => !l.batch && l.sessionTiming);
    return reply([
      '*Today*', ...(dayPlan(today, leads).length ? dayPlan(today, leads) : ['Nothing scheduled']),
      '', '*Tomorrow*', ...(dayPlan(tomorrow, leads).length ? dayPlan(tomorrow, leads) : ['Nothing scheduled']),
      ...(week.length ? ['', '*Demos, next 7 days*', ...week.map((l) => `• ${fmtIst(l.demoAt!)}: ${leadLine(l)}`)] : []),
      ...(custom.length ? ['', '*Custom regular timings*', ...custom.map((l) => `• ${leadLine(l)}: ${l.sessionTiming}`)] : []),
    ].join('\n'));
  }
  if (c === 'batch' && !rest.length) {
    const list = activeBatches();
    return reply(list.length ? list.map((b, i) => `${i + 1}. ${b.title}, starts ${b.starts}, ${b.schedule}`).join('\n') + '\n\nAssign: batch <number> <batch no.>' : 'No active batches in the site config.');
  }
  if ((c === 'demo' || c === 'batch' || c === 'timing') && rest.length) {
    const phone = normalisePhone(rest[0] ?? '');
    const lead = phone ? await getLead(phone) : null;
    if (!lead) return reply(`No lead found for ${rest[0]}.`);
    const before = { demoAt: lead.demoAt, batch: lead.batch, sessionTiming: lead.sessionTiming };
    if (c === 'demo') {
      if (rest[1]?.toLowerCase() === 'clear') { lead.demoAt = undefined; await saveLead(lead); return reply(`Demo time cleared for ${leadLine(lead)}.`); }
      const t = parseIst(`${rest[1] ?? ''}T${(rest[2] ?? '').padStart(5, '0')}`);
      if (!Number.isFinite(t)) return reply('Use: demo <number> <YYYY-MM-DD> <HH:MM>, for example demo 9876543210 2026-12-05 19:00');
      lead.demoAt = t;
      if (!['demo_done', 'enrolled_partial', 'enrolled_full'].includes(lead.status)) await setStatus(lead, 'demo_scheduled', 'karthik');
    } else if (c === 'batch') {
      const b = activeBatches()[Number(rest[1]) - 1];
      if (!b) return reply('Send "batch" to see the batch numbers.');
      lead.batch = batchKey(b);
    } else {
      lead.sessionTiming = rest.slice(1).join(' ').slice(0, 200);
      lead.batch = undefined;
    }
    await logTimingChanges(lead, before, 'set by Karthik');
    await saveLead(lead);
    return reply(c === 'demo' ? `Demo for ${leadLine(lead)}: ${fmtIst(lead.demoAt!)}` : `Regular sessions for ${leadLine(lead)}: ${sessionLabel(lead)}`);
  }
  if (c === 'leads' || c === 'demo') {
    const leads = (await listLeads(200)).filter((l) => (c === 'demo' ? l.status === 'looking_for_demo' || l.status === 'demo_scheduled' : true)).slice(0, 25);
    if (!leads.length) return reply('No leads yet.');
    return reply(leads.map((l) => `• ${leadLine(l)} [${STATUSES[l.status]}]`).join('\n'));
  }
  if (c === 'status' || c === 'note') {
    const phone = normalisePhone(rest[0] ?? '');
    const lead = phone ? await getLead(phone) : null;
    if (!lead) return reply(`No lead found for ${rest[0] ?? '(missing number)'}.`);
    if (c === 'note') {
      lead.notes = [lead.notes, rest.slice(1).join(' ')].filter(Boolean).join('\n').slice(-1000);
      await saveLead(lead);
      return reply(`Note saved for ${leadLine(lead)}.`);
    }
    const s = rest[1]?.toLowerCase();
    if (!isStatus(s)) return reply(`Status must be one of: ${statusHelp}`);
    await setStatus(lead, s, 'karthik');
    if (s === 'enrolled_full') lead.balanceDue = 0;
    await saveLead(lead);
    return reply(`${leadLine(lead)} is now: ${STATUSES[s]}`);
  }
  return reply(`Commands:\n• summary\n• schedule (today, tomorrow, demos this week)\n• leads\n• demo (who wants a demo)\n• demo <number> 2026-12-05 19:00\n• batch (list) / batch <number> <batch no.>\n• timing <number> <custom timing>\n• mode auto | busy | off\n• status <number> <status>\n• note <number> <text>\n\nStatuses: ${statusHelp}`);
}
