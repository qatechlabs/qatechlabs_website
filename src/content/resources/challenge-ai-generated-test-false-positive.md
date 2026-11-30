---
title: "Challenge: The AI-written test that passes but tests nothing"
description: "An AI agent generated a neat, green Playwright test for password reset. It would still pass if the feature were broken. Learn to review AI-generated tests like a senior QA."
type: "Challenge"
access: "free"
topic: "AI for QA"
level: "Intermediate"
---

## The problem

Your team now uses an AI coding agent to draft tests. It produced this for "user can reset their password", and it passes:

```ts
test('user can reset password', async ({ page }) => {
  await page.goto('/forgot-password');
  await page.getByLabel('Email').fill('qa.user@example.com');
  await page.getByRole('button', { name: 'Send reset link' }).click();
  await expect(page.locator('body')).toBeVisible();
  await expect(page.getByText(/reset/i)).toBeVisible();
});
```

Your lead asks: "Would this test fail if password reset were broken?"

## Your task

1. List what is wrong with the test.
2. Rewrite it so it proves the feature works.
3. Write a short checklist your team can use to review every AI-generated test.

## Hints

- The word "reset" is already on the page before you click anything.
- What is the actual user outcome of a password reset?

## Solution

**What is wrong.**

- `body` is always visible. That assertion can never fail.
- `/reset/i` matches the page heading "Reset your password", which is there before the click. The test passes even if the button does nothing.
- It stops at "link sent". The feature is "user can set a new password and log in with it".
- It never checks the negative path: the old password must stop working.

**A test that would catch a broken feature.**

```ts
test('user can reset password and log in with the new one', async ({ page, request }) => {
  const user = await createUser(request);                 // API fixture: fresh user
  await page.goto('/forgot-password');
  await page.getByLabel('Email').fill(user.email);
  await page.getByRole('button', { name: 'Send reset link' }).click();
  await expect(page.getByRole('status')).toHaveText('Check your email for a reset link');

  const link = await getResetLinkFromMailbox(request, user.email); // test mailbox API
  await page.goto(link);
  await page.getByLabel('New password').fill('N3w-Passw0rd!');
  await page.getByLabel('Confirm password').fill('N3w-Passw0rd!');
  await page.getByRole('button', { name: 'Update password' }).click();

  await login(page, user.email, user.password);           // old password
  await expect(page.getByRole('alert')).toHaveText('Invalid email or password');
  await login(page, user.email, 'N3w-Passw0rd!');         // new password
  await expect(page).toHaveURL(/dashboard/);
});
```

**Review checklist for AI-generated tests.**

1. **Break it on purpose.** Comment out the feature or change the expected value. Does the test fail? If not, it is not a test.
2. **Every assertion checks an outcome** the user or business cares about, not that the page exists.
3. **Text assertions are exact** and target a specific element (`getByRole('status')`), not the whole page.
4. **Test data is created by the test**, not borrowed from a shared account.
5. **Negative path covered** where it matters (old password rejected, unauthorised user blocked).
6. **No invented APIs or selectors.** Agents sometimes call helper functions or test IDs that do not exist in your project.
7. **A human signs off.** AI drafts; the accountable engineer approves.

## Interview angle

"How do you use AI in testing?" is now a common question. A strong answer: "I use agents to draft tests and test data, then review them against a checklist: I break the feature to confirm the test fails, check every assertion is meaningful, and never merge a generated test I would not have written myself."
