/**
 * Wording of the agreement ticks (shown in the enrol modal) and the owner's proof copy that
 * /api/agreement/accept emails to Karthik after every signing. No imports, so tests can load it.
 */

export type TickId = 'payment' | 'refund' | 'makeup' | 'recordings' | 'declaration';

/** The ticks the student must give, in order, with the exact wording shown to them. */
export const agreementTicks = (balanceDays: number): [TickId, string][] => [
  ['payment', `I will pay the 40% balance (if I pay in two parts) within ${balanceDays} days after the regular sessions start. Access is paused if it is late.`],
  ['refund', 'I can get a full refund only if I ask in writing before the third live session. After that there is no refund if I leave for my own reasons. The exceptions are in term 3: serious illness, QA Tech Labs not delivering the course, and bundle courses that have not started.'],
  ['makeup', 'The trainer is a working professional. A session may sometimes be postponed with notice and made up within the limits in term 5; that is not a reason for a refund.'],
  ['recordings', 'Recordings, materials and my login are for me only. Sharing them ends my access without a refund.'],
  ['declaration', 'I have read the syllabus and this agreement, was offered a free demo class, and accept it freely.'],
];

export type AcceptanceRecord = {
  id: string; v: string; c: string; nm: string; e: string; p: string; at: string; ip: string; ua: string; otp: string;
};

/** Subject and plain-text body of the proof copy sent to the owner. */
export function ownerCopy(r: AcceptanceRecord, opts: { courseTitle: string; fee?: string; typedName: string; ticks: [TickId, string][]; agreementUrl: string }) {
  const ist = new Date(r.at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'medium' });
  const confirmed = r.otp === 'none' ? 'Ticks + typed full name (no code was sent)' : `Ticks + typed full name + 6-digit code sent by ${r.otp} and entered correctly`;
  const subject = `Agreement signed: ${r.nm} (${opts.courseTitle}) ${r.id}`;
  const text = [
    `A student signed the QA Tech Labs enrolment agreement. Keep this email as proof.`,
    `Payment is separate: look for the "Payment received" email for the same student.`,
    ``,
    `Agreement ID: ${r.id}`,
    `Agreement version: ${r.v}`,
    `Course: ${opts.courseTitle} (${r.c})`,
    ...(opts.fee ? [`Total fee agreed: ${opts.fee}`] : []),
    ``,
    `Student name: ${r.nm}`,
    `Typed signature: ${opts.typedName}`,
    `Email: ${r.e}`,
    `Phone: ${r.p}`,
    ``,
    `Signed at: ${ist} IST (${r.at} UTC)`,
    `How it was confirmed: ${confirmed}`,
    `IP address: ${r.ip || 'unknown'}`,
    `Browser: ${r.ua || 'unknown'}`,
    ``,
    `The student ticked each of these:`,
    ...opts.ticks.map(([, t], i) => `${i + 1}. ${t}`),
    ``,
    `Full agreement (version ${r.v}): ${opts.agreementUrl}`,
    `The same agreement ID, version, time, IP and confirmation method are also saved in the Razorpay order notes once the student pays.`,
  ].join('\n');
  return { subject, text };
}
