---
title: "Challenge: Cut a 4-hour regression suite to under 30 minutes"
description: "The release is blocked every sprint waiting for a 600-test UI suite. Diagnose where the time goes and design a faster pipeline without losing coverage."
type: "Challenge"
access: "free"
topic: "Automation"
level: "Advanced"
---

## The problem

Your end-to-end suite has 600 UI tests and takes 4 hours on one CI machine. Developers stopped waiting for it, so it runs nightly, and failures are found a day late. Your manager asks for a plan to get feedback in under 30 minutes on every pull request.

Facts from the logs:

- Every test logs in through the UI (about 8 seconds each).
- About 200 tests create data (users, orders) through the UI before the real check.
- Tests run one at a time.
- 90 tests check things like form validation messages and price calculations.

## Your task

Propose a plan with expected time savings for each step.

## Hints

- Multiply: 600 tests × 8 seconds of login.
- Which checks need a browser at all?
- How many machines can CI give you?

## Solution

**1. Log in once, reuse the session.** 600 × 8 s = 80 minutes spent on login alone. Log in once in a setup project and save the browser state:

```ts
// auth.setup.ts
setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.QA_USER!);
  await page.getByLabel('Password').fill(process.env.QA_PASS!);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.context().storageState({ path: '.auth/user.json' });
});
// playwright.config.ts: projects: [{ name: 'setup', testMatch: /auth\.setup\.ts/ },
//   { name: 'e2e', dependencies: ['setup'], use: { storageState: '.auth/user.json' } }]
```

Saves around 75 minutes.

**2. Create test data through the API.** Creating a user and an order through the UI takes 20 to 40 seconds; the API does it in under a second. For 200 tests that is another 60 to 90 minutes saved, and the tests become less fragile.

**3. Push checks down the pyramid.** Validation messages and price calculations belong in unit or API tests. Move most of those 90 tests to the API layer (milliseconds each) and keep a few UI checks that the message is displayed.

**4. Run in parallel and shard.** After steps 1 to 3 the suite might take about 70 minutes serially. With 4 workers per machine and 4 CI machines:

```yaml
strategy:
  matrix: { shard: [1/4, 2/4, 3/4, 4/4] }
steps:
  - run: npx playwright test --shard=${{ matrix.shard }} --workers=4
```

Expect roughly 6 to 10 minutes, provided every test creates its own data and does not depend on another test.

**5. Tiered pipeline.**

| When | What | Target time |
|---|---|---|
| Every pull request | Smoke tag + tests related to changed areas | under 10 min |
| Merge to main | Full sharded suite | under 30 min |
| Nightly | Full suite on all browsers + visual checks | no limit |

**6. Keep it fast.** Track the slowest 20 tests every week, quarantine flaky tests with an owner and a deadline, and delete tests that duplicate API coverage.

## Interview angle

"How would you speed up a slow suite?" is a senior-level favourite. Show numbers: where the time goes, which fix saves how much, and how you keep coverage (moving checks down the pyramid, not deleting them).
