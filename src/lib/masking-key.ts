/**
 * Signs licence keys for the Test Data Masking app (Ed25519). Server-only. No other imports, so tests can load it.
 *
 * key = "TV1." + base64url(JSON{c: company, p: plan, e: expiry ms, s: seats, i: payment id}) + "." + signature
 * The app checks keys offline with the matching public key; only the server holding the private key
 * (TESTVAULT_LICENCE_PRIVATE_KEY) can make them. Ed25519 signatures are deterministic.
 */
import { createPrivateKey, sign } from 'node:crypto';

export interface MaskingLicence { c: string; p: 'team' | 'enterprise' | 'pilot'; e: number; s: number; i?: string }

/** PEM from the env var. Vercel env values may hold the PEM with real newlines or with "\n". */
export function maskingPrivateKey(): string | null {
  const raw = ((import.meta.env?.TESTVAULT_LICENCE_PRIVATE_KEY ?? process.env.TESTVAULT_LICENCE_PRIVATE_KEY) as string | undefined)?.trim();
  return raw ? raw.replace(/\\n/g, '\n') : null;
}

export function signMaskingLicence(privateKeyPem: string, lic: MaskingLicence): string {
  const payload = Buffer.from(JSON.stringify(lic)).toString('base64url');
  const sig = sign(null, Buffer.from(`TV1.${payload}`), createPrivateKey(privateKeyPem)).toString('base64url');
  return `TV1.${payload}.${sig}`;
}
