---
title: "Challenge: The test that passes locally but fails in CI"
description: "A Playwright checkout test is green on your laptop and red in GitHub Actions one run in five. Find the race, fix it properly, and explain it in an interview."
type: "Challenge"
access: "free"
topic: "Automation"
level: "Intermediate"
---

## The problem

Your team's checkout test passes every time on your laptop. In GitHub Actions it fails about one run in five with:

```text
Error: expect(received).toBe(expected)
Expected: "₹1,499"
Received: "₹0"
  at tests/checkout.spec.ts:18
```

Here is the test:

```ts
test('order total updates after applying a coupon', async ({ page }) => {
  await page.goto('/cart');
  await page.getByPlaceholder('Coupon code').fill('SAVE10');
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.waitForTimeout(1000);
  const total = await page.locator('#order-total').textContent();
  expect(total).toBe('₹1,499');
});
```

The developer says, "It works, CI is just slow." Your lead wants it fixed today, without adding retries.

## Your task

1. Explain why it fails only in CI.
2. Rewrite the test so it is reliable on any machine.
3. Name two things you would add to the pipeline so the next flaky test is easier to diagnose.

## Hints

- What does `waitForTimeout(1000)` actually guarantee?
- `textContent()` reads the value once. Does `expect(...).toBe()` retry?
- CI runners have fewer CPU cores and run tests in parallel.

## Solution

**Why it fails.** Applying the coupon triggers an API call and the total re-renders when it returns. The test sleeps a fixed 1 second, reads the text once, then asserts. On a fast laptop the API returns in 300 ms, so the value is ready. On a busy CI runner it sometimes takes 1.2 seconds, the test reads the placeholder `₹0`, and the plain `toBe` assertion fails immediately. This is a race condition, not a "slow CI" problem.

**The fix: wait for the thing you care about.**

```ts
test('order total updates after applying a coupon', async ({ page }) => {
  await page.goto('/cart');
  await page.getByPlaceholder('Coupon code').fill('SAVE10');

  const applied = page.waitForResponse(
    (r) => r.url().includes('/api/cart/coupon') && r.ok(),
  );
  await page.getByRole('button', { name: 'Apply' }).click();
  await applied;

  // Web-first assertion: retries until the text matches or the timeout ends
  await expect(page.getByTestId('order-total')).toHaveText('₹1,499');
});
```

What changed:

- `waitForTimeout` is gone. Fixed sleeps are either too short (flaky) or too long (slow).
- `waitForResponse` ties the test to the real event: the coupon API returned successfully.
- `await expect(locator).toHaveText()` is a web-first assertion. It keeps retrying until the text matches, so a late re-render is fine.
- A `data-testid` replaces `#order-total`, which is safer if the ID or CSS changes.

**Make the next one easier to diagnose.**

```ts
// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 1 : 0,       // retries reveal flakiness; they do not hide it
  use: { trace: 'on-first-retry', video: 'retain-on-failure' },
  reporter: [['html'], ['github']],
});
```

Then upload `playwright-report/` as a CI artifact. When a test fails, you open the trace and see the network call, the DOM and the timing at the exact moment of failure. Also consider `failOnFlakyTests: true` in recent Playwright versions so a test that only passes on retry fails the build instead of quietly turning green.

## Interview angle

"Tell me about a flaky test you fixed" is one of the most common automation questions. Answer with this structure: **symptom** (fails 1 in 5 in CI), **root cause** (fixed sleep plus a non-retrying assertion racing an API call), **fix** (wait for the response and use web-first assertions), **prevention** (traces on retry, flaky tests fail the build).
