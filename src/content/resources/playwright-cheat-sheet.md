---
title: "Playwright + TypeScript Cheat Sheet"
description: "Locators, actions, assertions, fixtures, API testing, config and CLI flags on a few printable pages."
type: "Cheat sheet"
access: "free"
topic: "Automation"
---

## Setup

```bash
npm init playwright@latest        # new project with config and example test
npx playwright install            # download browsers
npx playwright test               # run all tests
npx playwright test --ui          # UI mode: watch, time-travel, pick locators
npx playwright codegen https://example.com   # record actions into code
npx playwright show-report        # open the last HTML report
```

## Test structure

```ts
import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('valid user can sign in @smoke', async ({ page }) => {
    await page.getByLabel('Email').fill('qa@example.com');
    await page.getByLabel('Password').fill('secret');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page).toHaveURL(/dashboard/);
  });
});
```

## Locators (in order of preference)

| Locator | Example |
| --- | --- |
| Role | `page.getByRole('button', { name: 'Save' })` |
| Label | `page.getByLabel('Email')` |
| Placeholder | `page.getByPlaceholder('Search')` |
| Text | `page.getByText('Welcome back')` |
| Alt text / title | `page.getByAltText('logo')`, `page.getByTitle('Close')` |
| Test id | `page.getByTestId('cart-total')` |
| CSS | `page.locator('.card >> nth=0')`, `page.locator('#id')` |
| XPath | `page.locator('//table//tr[2]/td[3]')` |

Chaining and filtering:

```ts
page.getByRole('row').filter({ hasText: 'Karthik' }).getByRole('button', { name: 'Edit' });
page.locator('li').nth(2);  page.locator('li').first();  page.locator('li').last();
```

## Actions

```ts
await locator.click();               await locator.dblclick();
await locator.fill('text');          await locator.pressSequentially('slow typing');
await locator.press('Enter');        await locator.check();  await locator.uncheck();
await locator.selectOption('IN');    await locator.hover();
await locator.setInputFiles('cv.pdf');
await locator.dragTo(target);
const [download] = await Promise.all([page.waitForEvent('download'), page.getByText('Export').click()]);
page.on('dialog', (d) => d.accept());   // alerts and confirms
const frame = page.frameLocator('#payment-frame'); await frame.getByLabel('Card').fill('4111...');
```

## Web-first assertions (auto-retry)

```ts
await expect(locator).toBeVisible();        await expect(locator).toBeHidden();
await expect(locator).toHaveText('Saved');  await expect(locator).toContainText('Save');
await expect(locator).toHaveValue('42');    await expect(locator).toBeEnabled();
await expect(locator).toBeChecked();        await expect(locator).toHaveCount(3);
await expect(locator).toHaveAttribute('href', /pricing/);
await expect(page).toHaveTitle(/QA Tech Labs/);
await expect(page).toHaveScreenshot();      // visual comparison
await expect.soft(locator).toHaveText('x'); // keep going on failure
```

## API testing

```ts
test('create user', async ({ request }) => {
  const res = await request.post('/api/users', { data: { name: 'Asha' } });
  expect(res.status()).toBe(201);
  const body = await res.json();
  expect(body).toMatchObject({ name: 'Asha' });
});
```

## Fixtures and Page Objects

```ts
// fixtures.ts
import { test as base } from '@playwright/test';
import { LoginPage } from './pages/login-page';

export const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
});
```

## Network

```ts
await page.route('**/api/products', (route) => route.fulfill({ json: [{ id: 1, name: 'Mock' }] }));
await page.route('**/*.{png,jpg}', (route) => route.abort());
const res = await page.waitForResponse('**/api/orders');
```

## Auth once, reuse everywhere

```ts
// auth.setup.ts
await page.context().storageState({ path: '.auth/user.json' });
// playwright.config.ts → use: { storageState: '.auth/user.json' }
```

## Useful config

```ts
export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  reporter: [['html'], ['list']],
  use: { baseURL: 'https://staging.example.com', trace: 'on-first-retry', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
```

## CLI flags

| Flag | What it does |
| --- | --- |
| `--grep @smoke` | Run tests whose title matches |
| `--project=chromium` | One browser project |
| `--headed` | Show the browser |
| `--debug` | Step through with the inspector |
| `--workers=1` | No parallelism |
| `--shard=1/4` | Split the suite across CI machines |
| `--last-failed` | Re-run only failures |
| `--trace on` | Record traces for every test |
