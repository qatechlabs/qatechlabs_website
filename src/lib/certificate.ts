/**
 * Server-side settings for course completion certificates.
 *   CERTIFICATE_SECRET     signs every certificate. Set it once and never change it, or old certificates stop verifying.
 *   CERTIFICATE_ADMIN_KEY  the password the owner types on /certificates/issue to create a certificate.
 */
export * from './certificate-token';

const env = (k: string) => (import.meta.env?.[k] ?? process.env[k]) as string | undefined;
export const certificateSecret = () => env('CERTIFICATE_SECRET') || '';
export const certificateAdminKey = () => env('CERTIFICATE_ADMIN_KEY') || '';

/** IDs of certificates that were withdrawn (issued by mistake, or misuse). The verify page shows these as withdrawn. */
export const revokedCertificates: string[] = [];
