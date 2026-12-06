/** Test Data Pro plans. Prices in INR; checkout reads them from here, never from the browser. */
export const PRO_PLANS = {
  'pro-30': { title: 'Test Data Pro (30 days)', label: '30 days', price: 999, days: 30 },
  'pro-365': { title: 'Test Data Pro (1 year)', label: '1 year', price: 9999, days: 365 },
} as const;
export type ProPlan = keyof typeof PRO_PLANS;
export const isProPlan = (v: unknown): v is ProPlan => typeof v === 'string' && v in PRO_PLANS;

/** Rows per download in the browser. */
export const FREE_MAX_ROWS = 1000;
export const PRO_MAX_ROWS = 50000;
/** Rows per API call (Pro only). */
export const API_MAX_ROWS = 1000;
