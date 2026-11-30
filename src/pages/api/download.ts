/**
 * GET /api/download?t=<signed token>
 * Streams a premium file from private/resources/ after checking the token
 * issued by /api/razorpay/verify. Files in private/ are never public; they are
 * bundled into this function via `includeFiles` in astro.config.mjs.
 */
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join, basename } from 'node:path';
import { razorpayKeys, readDownload } from '../../lib/razorpay';

export const prerender = false;

const TYPES: Record<string, string> = { pdf: 'application/pdf', zip: 'application/zip' };

export const GET: APIRoute = async ({ url }) => {
  const keys = razorpayKeys();
  if (!keys) return new Response('Downloads are not configured yet.', { status: 503 });
  const data = readDownload(keys.keySecret, url.searchParams.get('t') ?? '');
  if (!data) {
    return new Response('This download link is invalid or has expired. Email support@qatechlabs.com with your payment ID and we will send a fresh one.', { status: 403 });
  }
  const file = basename(data.f); // never allow paths
  try {
    const body = await readFile(join(process.cwd(), 'private', 'resources', file));
    return new Response(body, {
      headers: {
        'content-type': TYPES[file.split('.').pop() ?? ''] ?? 'application/octet-stream',
        'content-disposition': `attachment; filename="qatechlabs-${file}"`,
        'cache-control': 'private, no-store',
      },
    });
  } catch (err) {
    console.error('Missing premium file', file, err);
    return new Response('File not found. Email support@qatechlabs.com with your payment ID.', { status: 404 });
  }
};
