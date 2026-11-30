/**
 * Karthik's most popular LinkedIn posts. Fill from LinkedIn analytics (Post analytics, Impressions).
 * Only add real posts with real numbers. While this list is empty, the Radar page shows `tips` instead.
 */
export type LinkedInPost = { url: string; hook: string; impressions?: number; date?: string };
export const topPosts: LinkedInPost[] = [];

/** Short original tips by QA Tech Labs, shown until real top posts are added. */
export const tips = [
  { title: 'Stop using sleep in tests', body: 'A fixed wait is either too short (flaky) or too long (slow). Wait for the event you care about: a response, a URL, or text on the screen. Playwright\'s expect() retries for you.' },
  { title: 'Your test passed. Would it fail?', body: 'Before you trust a new test, break the feature on purpose. If the test still passes, it is not testing anything. This matters even more for AI-generated tests.' },
  { title: 'Status 200 is not a test', body: 'An API can return 200 with the wrong body. Validate the schema, the business values and the error cases, not just the status code.' },
  { title: 'Log in once, not 600 times', body: 'Save the logged-in browser state once and reuse it. One change like this can cut an hour from a big UI suite.' },
  { title: 'Flaky tests are bugs', body: 'Give every flaky test an owner and a deadline. A suite people do not trust is a suite people stop reading.' },
  { title: 'Testing AI features', body: 'Test the deterministic parts strictly (tool calls, data, permissions) and measure the rest with golden datasets and pass-rate thresholds.' },
];
