import type { APIRoute } from 'astro';
import { COOKIE, login } from '../../../lib/admin-auth';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const form = await request.formData();
  if (form.get('logout')) { cookies.delete(COOKIE, { path: '/' }); return redirect('/admin/leads', 303); }
  await new Promise((r) => setTimeout(r, 400)); // slows down password guessing
  return redirect(login(cookies, String(form.get('password') ?? '')) ? '/admin/leads' : '/admin/leads?error=1', 303);
};
