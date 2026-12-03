/**
 * What happens after a WhatsApp message arrives: wait a little, decide whether the AI may
 * reply, run the assistant, send the reply and update the lead.
 */
import { applyResult, runAgent } from './lead-agent';
import {
  addMsg, getLead, getMode, getMsgs, logEvent, saveLead, setStatus, withLock, type Lead,
} from './leadstore';
import { leadsApi, sendText } from './whatsapp';

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;
const num = (k: string, d: number) => { const n = Number(env(k)); return Number.isFinite(n) && n >= 0 ? n : d; };

/** Seconds to wait for Karthik before the AI answers, in 'auto' mode (max 240 on Vercel's 300 s limit). */
export const replyDelay = () => Math.min(num('WHATSAPP_AI_DELAY_SECONDS', 180), 240);
/** After Karthik writes in a chat himself, the AI stays quiet in that chat for this many hours. */
export const pauseHours = () => num('WHATSAPP_AI_PAUSE_HOURS', 12);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Runs after a student message (`triggerId` set) or one of Karthik's own messages (`triggerId` null).
 * Only the newest student message triggers a reply, so a burst of messages gets one answer.
 */
export async function processLead(phone: string, triggerId: string | null) {
  const mode = await getMode();
  await sleep((triggerId && mode === 'auto' ? replyDelay() : 8) * 1000);

  await withLock(phone, async () => {
    const lead = await getLead(phone);
    if (!lead) return;
    if (triggerId && lead.lastInboundId !== triggerId) return; // a newer message will handle it

    const now = Date.now();
    const ownerActive = !!lead.lastOwnerAt && now - lead.lastOwnerAt < pauseHours() * 3600_000;
    const ownerAnswered = !!lead.lastOwnerAt && !!lead.lastInboundAt && lead.lastOwnerAt >= lead.lastInboundAt;
    const within24h = !!lead.lastInboundAt && now - lead.lastInboundAt < 23 * 3600_000;
    const mayReply = !!triggerId && mode !== 'off' && !ownerActive && !ownerAnswered && within24h;

    const msgs = await getMsgs(phone);
    let result;
    try {
      result = await runAgent(lead, msgs, mayReply);
    } catch (err) {
      console.error('lead agent failed', err);
      return;
    }
    if (!result) return;

    const wasFlagged = lead.needsKarthik;
    const wanted = applyResult(lead, result);
    if (wanted) await setStatus(lead, wanted, 'ai');
    if (lead.needsKarthik && !wasFlagged) await logEvent({ type: 'handoff', phone, at: now, reason: lead.handoffReason ?? '' });

    if (mayReply && result.reply.trim()) {
      const api = leadsApi();
      if (api) {
        try {
          await sendText(api, phone, result.reply.trim());
          await addMsg(phone, { from: 'ai', text: result.reply.trim(), at: Date.now() });
          lead.lastAiAt = Date.now();
          await logEvent({ type: 'ai_reply', phone, at: Date.now() });
        } catch (err) {
          console.error('WhatsApp reply failed', err);
        }
      }
    }
    await saveLead(lead);
  });
}

/** Text for a status line in summaries and admin replies. */
export function leadLine(l: Lead) {
  const bits = [l.course, l.role && l.experience ? `${l.role}, ${l.experience}` : l.role || l.experience, l.preferredTiming].filter(Boolean);
  return `${l.name || l.profileName || 'Unknown'} (+${l.phone})${bits.length ? `: ${bits.join(' · ')}` : ''}`;
}
