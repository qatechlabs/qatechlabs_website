/**
 * GET /api/certificate/pdf?c=<token>
 * The certificate as a PDF. Anyone with a valid certificate link can download it; a link that does not
 * verify, or a withdrawn certificate, gets nothing.
 */
import type { APIRoute } from 'astro';
import { certificateSecret, readCertificate, certificateId, verifyUrl, revokedCertificates } from '../../../lib/certificate';
import { certificatePdf } from '../../../lib/certificate-pdf';
import fontDisplay from '@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff?inline';
import fontRegular from '@fontsource/geist/files/geist-latin-400-normal.woff?inline';
import fontBold from '@fontsource/geist/files/geist-latin-600-normal.woff?inline';

export const prerender = false;
const bytes = (dataUrl: string) => new Uint8Array(Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64'));

export const GET: APIRoute = async ({ url }) => {
  const token = url.searchParams.get('c') ?? '', cert = readCertificate(certificateSecret(), token);
  if (!cert) return new Response('This certificate link is not valid.', { status: 404 });
  const id = certificateId(token, cert);
  if (revokedCertificates.includes(id)) return new Response('This certificate was withdrawn.', { status: 410 });
  const pdf = await certificatePdf(cert, { id, url: verifyUrl(token), fonts: { display: bytes(fontDisplay), regular: bytes(fontRegular), bold: bytes(fontBold) } });
  const file = `QA-Tech-Labs-certificate-${cert.n.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'student'}.pdf`;
  return new Response(pdf, { headers: { 'content-type': 'application/pdf', 'content-disposition': `inline; filename="${file}"`, 'cache-control': 'private, max-age=300' } });
};
