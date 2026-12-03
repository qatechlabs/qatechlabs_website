/** The daily WhatsApp summary of leads for Karthik. */
import { site } from '../config/site';
import { STATUSES, displayName, eventsFor, istDay, listLeads, type Lead, type LeadStatus } from './leadstore';
import { leadLine } from './lead-flow';

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export async function buildSummary(day = istDay()) {
  const [leads, events] = await Promise.all([listLeads(500), eventsFor(day)]);
  const byPhone = new Map(leads.map((l) => [l.phone, l]));
  const name = (p: string) => { const l = byPhone.get(p); return l ? displayName(l) : `+${p}`; };

  const newLeads = events.filter((e) => e.type === 'new_lead');
  const aiReplies = events.filter((e) => e.type === 'ai_reply');
  const contacted = new Set(events.map((e) => e.phone));
  const payments = events.filter((e) => e.type === 'payment');
  const moves = events.filter((e) => e.type === 'status' && e.by !== 'payment');

  const counts = new Map<LeadStatus, number>();
  for (const l of leads) counts.set(l.status, (counts.get(l.status) ?? 0) + 1);

  const list = (title: string, ls: Lead[], extra?: (l: Lead) => string) =>
    ls.length ? [`\n*${title} (${ls.length})*`, ...ls.slice(0, 12).map((l) => `• ${leadLine(l)}${extra ? ` ${extra(l)}` : ''}`), ...(ls.length > 12 ? [`…and ${ls.length - 12} more`] : [])] : [];

  const lines = [
    `*${site.name} leads, ${new Date(`${day}T12:00:00+05:30`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}*`,
    `Today: ${newLeads.length} new, ${contacted.size} chats active, ${aiReplies.length} AI replies${payments.length ? `, ${payments.length} payment(s) ${inr(payments.reduce((a, e) => a + (e.type === 'payment' ? e.amount : 0), 0))}` : ''}.`,
    '',
    '*All leads by status*',
    ...(Object.keys(STATUSES) as LeadStatus[]).filter((s) => counts.get(s)).map((s) => `${STATUSES[s]}: ${counts.get(s)}`),
    ...list('Need you personally', leads.filter((l) => l.needsKarthik), (l) => (l.handoffReason ? `, ${l.handoffReason}` : '')),
    ...list('Waiting for a demo slot', leads.filter((l) => l.status === 'looking_for_demo')),
    ...list('Part paid, 40% balance due', leads.filter((l) => l.status === 'enrolled_partial'), (l) => (l.balanceDue ? `, due ${inr(l.balanceDue)}` : '')),
    ...list('New today', newLeads.map((e) => byPhone.get(e.phone)).filter((l): l is Lead => !!l)),
    ...(moves.length ? ['\n*Status changes today*', ...moves.slice(0, 15).map((e) => (e.type === 'status' ? `• ${name(e.phone)}: ${STATUSES[e.from]} → ${STATUSES[e.to]}` : ''))] : []),
    `\nFull list: ${site.url}/admin/leads`,
  ];
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
