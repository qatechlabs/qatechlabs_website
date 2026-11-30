---
title: "Production Playwright Framework Starter"
description: "A ready-to-run Playwright + TypeScript framework (UI + API) with page objects, fixtures, data factories, session reuse, multi-browser projects, GitHub Actions and Docker, plus a PDF guide explaining every design choice."
type: "Starter project"
access: "paid"
price: 1499
pages: 5
bundle: "playwright-framework-starter.zip"
topic: "Automation"
contents:
  - "Project files (ZIP): 23 files, runs in five minutes with npm install and npm test"
  - "UI tests on a practice e-commerce site and API tests on a practice booking API"
  - "Page Object Model with a BasePage and typed page classes"
  - "Custom fixtures that inject pages and API clients into tests"
  - "Log in once with storageState and reuse the session everywhere"
  - "Test data factories for unique, overridable data"
  - "Projects for Chrome, Firefox, mobile and API; tags like @smoke"
  - "GitHub Actions pipeline with sharding, nightly runs and reports; Dockerfile"
  - "PDF guide: why each design decision was made and how to adapt it to your app"
---

## What you get

The ZIP contains a complete Playwright + TypeScript project. It tests two public practice applications so it runs out of the box:

- **UI:** saucedemo.com (login, inventory, cart, checkout)
- **API:** restful-booker.herokuapp.com (auth, create, read, update, patch, delete)

```bash
npm install
npx playwright install
cp .env.example .env
npm test
```

This guide explains how the framework is put together and why, so you can explain it in an interview and adapt it to your own application.

## Folder structure

```text
config/env.ts            environment settings
pages/                   page objects
api/                     API clients
data/                    factories and constants
fixtures/index.ts        custom fixtures
tests/auth.setup.ts      one-time login
tests/ui/                UI specs
tests/api/               API specs
playwright.config.ts     projects, reporters, retries
.github/workflows/       CI pipeline
Dockerfile               consistent runs anywhere
```

**Rule of thumb:** tests describe behaviour and assert. Everything else (how to find elements, how to call APIs, where data comes from) lives outside the test files.

## 1. Configuration: one source of truth

`config/env.ts` reads environment variables (from `.env` locally, from CI variables in pipelines) and exposes a typed `env` object. Missing required values fail fast with a clear message.

Why:

- No URLs or passwords in test code
- Switching environments is one variable (`UI_BASE_URL`)
- CI secrets are injected without code changes

## 2. playwright.config.ts: projects do the heavy lifting

```ts
projects: [
  { name: 'setup', testMatch: /auth\.setup\.ts/ },
  { name: 'ui', testDir: './tests/ui', dependencies: ['setup'], use: { storageState: '.auth/standard-user.json' } },
  { name: 'ui-firefox', grep: /@smoke/, ... },
  { name: 'ui-mobile',  grep: /@smoke/, use: { ...devices['Pixel 7'] } },
  { name: 'api', testDir: './tests/api', use: { baseURL: env.apiBaseUrl } },
]
```

- **setup** runs once and saves a logged-in session.
- **ui** runs everything on Chrome using that session.
- **ui-firefox** and **ui-mobile** run only `@smoke` tests: cross-browser confidence without tripling the run time.
- **api** has its own base URL and no browser at all, so it is fast.

Other choices: `trace: 'on-first-retry'` (full debugging info only when needed), `retries: 1` in CI only (a retry that passes is reported as flaky, not hidden), `forbidOnly` in CI (a forgotten `test.only` fails the build), and `testIdAttribute: 'data-test'` because the practice site uses `data-test`.

## 3. Page objects

```ts
export class LoginPage extends BasePage {
  readonly path = '/';
  readonly username = this.page.getByPlaceholder('Username');
  ...
  async login(username: string, password: string) { ... }
  async expectError(message: string | RegExp) { ... }
}
```

Design rules used:

1. **Locators are public readonly properties** so tests can assert on them directly (`expect(inventoryPage.title).toHaveText('Products')`) without wrapper methods for every check.
2. **Methods represent user intent** (`addToCart(...names)`, `fillCustomer(customer)`), not single clicks.
3. **Page-specific assertions** that are reused (`expectCartCount`, `expectOrderComplete`) live in the page; one-off assertions stay in tests.
4. **Role, label, placeholder and test-id locators** first. They are resilient and push the app towards accessibility.
5. **BasePage is tiny.** Deep inheritance chains make frameworks hard to follow.

## 4. Fixtures instead of beforeEach boilerplate

```ts
export const test = base.extend<Pages & Api>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  authedBookings: async ({ request }, use) => {
    const client = new BookingClient(request);
    await client.authenticate(env.api.username, env.api.password);
    await use(client);
  },
});
```

Tests simply ask for what they need:

```ts
test('buyer completes an order', async ({ inventoryPage, cartPage, checkoutPage }) => { ... });
```

Why fixtures: lazy (created only when a test uses them), isolated per test, composable (`authedBookings` builds on `request`), and they keep tests readable. In interviews, this is the single most important difference between a beginner and a professional Playwright framework.

## 5. Log in once with storageState

`tests/auth.setup.ts` logs in through the UI once, then saves cookies and local storage to `.auth/standard-user.json`. UI projects load that file, so every test starts already logged in.

Tests that need a logged-out browser opt out:

```ts
test.use({ storageState: { cookies: [], origins: [] } });
```

Result: faster tests and fewer failures caused by the login page. For apps with API login, do the setup through the API instead of the UI to be faster still.

## 6. Test data factories

```ts
export const booking = (overrides: Partial<Booking> = {}): Booking => ({
  firstname: 'Ravi',
  lastname: `QA-${uid()}`,
  totalprice: 4500,
  ...overrides,
});
```

- **Unique by default** (`uid()`), so parallel tests never collide
- **Readable defaults**, so a test only states what matters: `customer({ postalCode: '' })`
- **Typed**, so API changes break at compile time, not at run time

## 7. API client and API tests

`BookingClient` has one method per endpoint and no business assertions. Tests decide what is correct:

```ts
const created = await bookings.create(payload);
expect(created.status()).toBe(200);
expect((await created.json()).booking).toMatchObject(payload);
```

The suite covers create and read, authorisation (update without token is rejected), partial update keeps other fields, and delete then 404. Use the same pattern to seed data for UI tests through APIs: it is 10 to 50 times faster than clicking.

## 8. Data-driven tests without extra libraries

```ts
const invalid = [
  { name: 'empty username', user: '', pass: 'x', message: 'Username is required' },
  ...
];
for (const c of invalid) {
  test(`rejects ${c.name}`, async ({ loginPage }) => { ... });
}
```

Each case becomes its own test with its own name in the report, and they run in parallel.

## 9. Tags and scripts

`@smoke` in titles, run with `npm run test:smoke`. Scripts in `package.json` give the team simple commands: `test`, `test:ui`, `test:api`, `test:smoke`, `test:headed`, `report`, `lint` (type check).

## 10. CI with GitHub Actions

The workflow runs on pushes, pull requests, nightly at 07:00 IST and on demand. It:

1. Installs dependencies with the npm cache
2. Installs only the browsers needed
3. Splits the suite across 2 machines with `--shard` (scale to more as the suite grows)
4. Uploads the HTML report as an artifact even when tests fail

Secrets come from repository secrets; non-secret settings from repository variables.

## 11. Docker

```bash
docker build -t qtl-tests .
docker run --rm --env-file .env qtl-tests
```

The official Playwright image has browsers and system dependencies preinstalled, so "works on my machine" problems disappear. Use the same image in Jenkins or GitLab.

## 12. Adapting it to your application

1. Set your URLs and credentials in `.env`.
2. Write `auth.setup.ts` for your login (UI or API).
3. Create page objects for your top three user journeys.
4. Create API clients for the endpoints those journeys need, and factories for their data.
5. Write tests for the journeys; tag the critical ones `@smoke`.
6. Push to GitHub and enable the workflow; add your secrets.
7. Delete the sample pages and specs.

## 13. Explaining it in an interview

> "Our Playwright framework is in TypeScript. Config comes from environment variables. We use the Page Object Model with role-based locators, and custom fixtures inject page objects and API clients into tests. A setup project logs in once and shares the session through storageState. Data comes from typed factories so parallel tests never clash, and we seed data through APIs to keep UI tests short. Chrome runs the full suite, Firefox and mobile run smoke tests. GitHub Actions shards the suite across machines on every pull request and nightly, with traces on retry and HTML reports as artifacts."

## 14. Next steps

- Add visual tests with `toHaveScreenshot()` for key pages
- Add accessibility scans with `@axe-core/playwright`
- Add network mocking for error states (`page.route`)
- Add Allure reporting if your team needs history and trends
- Join the Playwright + TypeScript (AI Enabled) live course to build this from an empty folder with code review
