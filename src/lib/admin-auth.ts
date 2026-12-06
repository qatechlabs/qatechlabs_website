/** Password login for the private leads page. Set ADMIN_PASSWORD in Vercel (long and random). */
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;
export const COOKIE = 'qtl_admin';

const token = (pw: string) => createHmac('sha256', pw).update('qtl-admin-v1').digest('hex');
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const adminConfigured = () => !!env('ADMIN_PASSWORD');

export function isAdmin(cookies: AstroCookies) {
  const pw = env('ADMIN_PASSWORD');
  const got = cookies.get(COOKIE)?.value;
  return !!pw && !!got && same(got, token(pw));
}

export function login(cookies: AstroCookies, password: string) {
  const pw = env('ADMIN_PASSWORD');
  if (!pw || !same(token(password), token(pw))) return false;
  cookies.set(COOKIE, token(pw), { path: '/', httpOnly: true, secure: true, sameSite: 'strict', maxAge: 60 * 60 * 24 * 30 });
  return true;
}
