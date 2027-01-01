/** Browser side of the early-bird offer: reads /api/offers and puts the right fee on the page. */
export interface PublicQuote { fee: number; regular: number; part: number; balance: number; left: number; total: number }

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

let pending: Promise<Record<string, PublicQuote>> | undefined;
/** The offers open now. Empty when there are none or they can't be read: the normal fee then stays on the page. */
export const loadOffers = (fresh = false) => {
  if (fresh || !pending) {
    pending = fetch(fresh ? '/api/offers?now' : '/api/offers').then((r) => (r.ok ? r.json() : {})).then((d) => d.offers ?? {}).catch(() => ({}));
  }
  return pending!;
};

/**
 * Writes a quote into every [data-fee-of=id] element. Only the first rupee amount in the element's text changes, so a
 * sentence can carry it. An element with data-was also shows the normal fee struck through while the early fee applies.
 */
export function paintFees(root: ParentNode, id: string, q: PublicQuote) {
  root.querySelectorAll<HTMLElement>(`[data-fee-of="${id}"]`).forEach((el) => {
    el.querySelector('.fee-was')?.remove();
    const kind = el.dataset.fee;
    const amount = rupees(kind === 'part' ? q.part : kind === 'balance' ? q.balance : q.fee);
    el.textContent = (el.textContent ?? '').replace(/₹[\d,]+/, () => amount);
    if ('was' in el.dataset && q.fee < q.regular) {
      const was = document.createElement('s');
      was.className = 'fee-was';
      was.textContent = rupees(q.regular);
      was.setAttribute('aria-label', `Normal fee ${rupees(q.regular)}`);
      el.append(was);
    }
  });
}
