/** Test Data Masking (the app teams install). Prices in INR. Change freely; checkout reads them on the server. */
export const MASKING_PLANS = {
  'team-30': { title: 'Test Data Masking, Team (30 days)', label: '30 days', price: 9999, days: 30, seats: 10 },
  'team-365': { title: 'Test Data Masking, Team (1 year)', label: '1 year (2 months free)', price: 99999, days: 365, seats: 10 },
} as const;
export type MaskingPlan = keyof typeof MASKING_PLANS;
export const isMaskingPlan = (v: unknown): v is MaskingPlan => typeof v === 'string' && v in MASKING_PLANS;

/** Enterprise is sold through a conversation (several teams, invoices, security review). */
export const ENTERPRISE_FROM = 300000;

/** Rows per table masked without a licence. Must match TRIAL_ROW_LIMIT in the app. */
export const TRIAL_ROWS = 1000;

/** Current release. When releasing a new version, copy the files into public/downloads/ and update this. */
export const MASKING_RELEASE = {
  version: '1.0.0',
  file: '/downloads/testvault-1.0.0.mjs',
  sha256: '/downloads/testvault-1.0.0.mjs.sha256',
  docker: 'ghcr.io/qatechlabs/testvault',
};
