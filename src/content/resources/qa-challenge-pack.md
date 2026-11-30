---
title: "QA Challenge Pack: 25 real-world problems with full solutions"
description: "Twenty-five problems taken from real projects: flaky tests, broken locators, API and data bugs, CI pipelines, performance and AI testing. Each has the problem, hints, a worked solution with code and the interview answer."
type: "Challenge"
access: "paid"
price: 999
pages: 8
topic: "Automation"
level: "Advanced"
contents:
  - "How to use this pack: attempt first, then compare"
  - "Playwright: 6 challenges (auth state, iframes, downloads, network mocking, parallel data clashes, visual diffs)"
  - "Selenium + Java: 5 challenges (shadow DOM, waits, Grid failures, file upload, multiple windows)"
  - "API testing: 5 challenges (token expiry, pagination, idempotency, rate limits, chained requests)"
  - "SQL and data: 3 challenges (duplicates, soft deletes, data migration checks)"
  - "CI/CD and performance: 3 challenges (pipeline secrets, quarantine strategy, a first load test)"
  - "AI for QA: 3 challenges (RAG answer testing, agent tool-call testing, MCP server testing)"
  - "Each challenge: problem, hints, worked solution with code, interview answer"
---

## How to use this pack

Read the problem and try it yourself for 15 to 20 minutes before you look at the hints. Write your answer down, in code where possible. Then compare it with the solution. The **interview answer** at the end of each challenge is a short version you can say out loud in two minutes.

Levels: **[I]** intermediate, **[A]** advanced.

## Playwright

### 1. [I] Every test logs in and the suite takes forever

**Problem.** 300 tests each log in through the UI. The login page is also rate-limited, so parallel runs start failing with "Too many attempts".

**Hints.** Log in once per worker or once per run. Playwright can save cookies and local storage.

**Solution.** Use a setup project that logs in once and saves `storageState`, then make every test project depend on it.

```ts
// playwright.config.ts
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  { name: 'chromium', dependencies: ['setup'],
    use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' } },
],
```

For tests that need different roles, save one state file per role (`admin.json`, `customer.json`) and pick it with `test.use({ storageState })`. Keep a handful of real login tests that do not use saved state.

**Interview answer.** "I authenticate once in a setup project, reuse storage state per role, and keep a few dedicated login tests. It removed minutes per run and stopped rate-limit failures."

### 2. [I] The payment form lives in an iframe

**Problem.** `page.getByLabel('Card number')` times out even though the field is visible.

**Hints.** Look at the DOM: the card form is in an `<iframe>` from the payment provider.

**Solution.** Locators do not cross frame boundaries on their own. Use `frameLocator`:

```ts
const card = page.frameLocator('iframe[title="Secure card payment"]');
await card.getByLabel('Card number').fill('4111 1111 1111 1111');
await card.getByLabel('Expiry').fill('12/30');
```

In test environments, prefer the provider's test mode and test cards, and never use real card data.

**Interview answer.** "Elements inside iframes need `frameLocator`; I scope locators to the frame by a stable attribute like its title."

### 3. [I] Verify an exported CSV, not just the click

**Problem.** The test clicks "Export" and passes. Last week the export was empty and nobody noticed.

**Solution.** Wait for the download and check its content.

```ts
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('button', { name: 'Export CSV' }).click(),
]);
const file = await download.path();
const rows = (await fs.readFile(file!, 'utf8')).trim().split('\n');
expect(rows[0]).toBe('order_id,customer,amount,status');
expect(rows.length).toBeGreaterThan(1);
expect(download.suggestedFilename()).toMatch(/^orders-\d{4}-\d{2}-\d{2}\.csv$/);
```

**Interview answer.** "A test should assert the outcome. For downloads I capture the file and validate the header, row count and file name."

### 4. [A] Test the error state the backend almost never returns

**Problem.** You must check the UI when the recommendations API returns a 500 or takes 10 seconds. You cannot break the real service.

**Solution.** Mock the network for that test only.

```ts
await page.route('**/api/recommendations*', (route) =>
  route.fulfill({ status: 500, body: JSON.stringify({ error: 'boom' }) }));
await page.goto('/home');
await expect(page.getByText('Recommendations are unavailable right now')).toBeVisible();
await expect(page.getByRole('link', { name: 'Shop all products' })).toBeVisible();
```

For the slow case, delay inside the handler and assert the loading skeleton appears. Keep mocked tests clearly named so nobody mistakes them for integration coverage.

**Interview answer.** "I use `page.route` to simulate failures and slow responses that are hard to reproduce, and keep a separate set of unmocked tests for real integration."

### 5. [A] Tests pass alone but fail in parallel

**Problem.** With `--workers=1` everything is green. With 6 workers, random tests fail with "email already exists" or wrong cart totals.

**Hints.** What do the tests share?

**Solution.** The tests share one user and fixed emails. Give each test its own data through a fixture:

```ts
export const test = base.extend<{ user: User }>({
  user: async ({ request }, use, testInfo) => {
    const email = `qa+${testInfo.workerIndex}-${Date.now()}@example.com`;
    const user = await createUserViaApi(request, email);
    await use(user);
    await deleteUserViaApi(request, user.id);
  },
});
```

Rules: no test depends on another test's data, no shared mutable accounts, and clean up what you create.

**Interview answer.** "Parallel failures usually mean shared state. I made every test create unique data in a fixture and clean it up."

### 6. [A] Visual tests fail on every CI run

**Problem.** `toHaveScreenshot()` passes locally but fails in CI with tiny pixel differences.

**Solution.** Fonts and rendering differ between operating systems. Generate and compare baselines in the same environment (the official Playwright Docker image), mask dynamic areas, and disable animations.

```ts
await expect(page).toHaveScreenshot('dashboard.png', {
  mask: [page.getByTestId('current-time'), page.getByTestId('user-avatar')],
  animations: 'disabled',
  maxDiffPixelRatio: 0.01,
});
```

Update baselines only through a reviewed pull request (`--update-snapshots`).

**Interview answer.** "Visual tests need a fixed rendering environment, masked dynamic content and reviewed baseline updates."

## Selenium + Java

### 7. [I] The element is inside a shadow root

**Problem.** `driver.findElement(By.cssSelector("#search-input"))` throws `NoSuchElementException`, but you can see the field in DevTools under `#shadow-root`.

**Solution.** Get the shadow root from its host, then search inside it (Selenium 4):

```java
SearchContext shadow = driver.findElement(By.cssSelector("app-search")).getShadowRoot();
shadow.findElement(By.cssSelector("#search-input")).sendKeys("shoes");
```

Inside a shadow root use CSS selectors; XPath is not supported there.

**Interview answer.** "Shadow DOM hides elements from normal queries; I use `getShadowRoot()` on the host and CSS inside it."

### 8. [I] Implicit and explicit waits together cause 30-second hangs

**Problem.** A check that an element is gone takes 30 seconds even though the element disappears in 1 second.

**Solution.** The framework sets `implicitlyWait(10s)` and also uses explicit waits. Mixing them makes timings unpredictable: each poll of the explicit wait can wait for the implicit timeout. Set implicit wait to zero and use only explicit waits:

```java
driver.manage().timeouts().implicitlyWait(Duration.ZERO);
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id("spinner")));
```

**Interview answer.** "Selenium's docs warn against mixing implicit and explicit waits. I use explicit waits only, wrapped in Page Object methods."

### 9. [A] Grid runs fail with "session not created"

**Problem.** Locally fine. On Selenium Grid, 20% of tests fail at startup with `SessionNotCreatedException` when 40 tests start together.

**Solution.** The Grid has fewer slots than parallel tests and the session request times out. Match the TestNG `thread-count` to the Grid's available slots, raise the session request timeout on the Grid, and check node logs for browser or driver version mismatches. Always quit sessions in `@AfterMethod(alwaysRun = true)` so slots are freed even when a test fails.

**Interview answer.** "I size parallelism to Grid capacity, make sure every session is quit in teardown, and check node logs for version mismatches."

### 10. [I] File upload works locally but not on Grid

**Problem.** `sendKeys("C:\\data\\invoice.pdf")` works on your laptop and fails on a remote node.

**Solution.** The file path is on your machine, not the node. Use a `LocalFileDetector` so Selenium uploads the file to the node first:

```java
((RemoteWebDriver) driver).setFileDetector(new LocalFileDetector());
driver.findElement(By.cssSelector("input[type=file]"))
      .sendKeys(Paths.get("src/test/resources/invoice.pdf").toAbsolutePath().toString());
```

Keep test files inside the project, not on someone's desktop.

**Interview answer.** "Remote drivers need `LocalFileDetector` for uploads, and test files live in the repo."

### 11. [I] A link opens a new tab and the test loses track

**Problem.** After clicking "View invoice", assertions run against the old tab.

**Solution.**

```java
String original = driver.getWindowHandle();
driver.findElement(By.linkText("View invoice")).click();
wait.until(ExpectedConditions.numberOfWindowsToBe(2));
for (String handle : driver.getWindowHandles()) {
    if (!handle.equals(original)) { driver.switchTo().window(handle); break; }
}
assertTrue(driver.getTitle().contains("Invoice"));
driver.close();
driver.switchTo().window(original);
```

**Interview answer.** "I save the original handle, wait for the new window, switch to it, and switch back after closing it."

## API testing

### 12. [I] Tests fail after 15 minutes because the token expires

**Problem.** The suite fetches a token once at startup. Long runs fail with 401 halfway through.

**Solution.** Create a small token provider that caches the token with its expiry time and refreshes it a minute early. Every request asks the provider for the token instead of using a static value. Also add one test that confirms an expired token gets 401, and one that a refreshed token works.

**Interview answer.** "I manage tokens in one place with expiry-aware refresh and test the expiry behaviour itself."

### 13. [I] Pagination skips and repeats records

**Problem.** `GET /products?page=2&size=20` sometimes returns items that were on page 1.

**Hints.** What if a product is added or deleted while you are paging?

**Solution.** Offset pagination shifts when data changes. Test it: create items between page requests and check for duplicates and gaps across all pages; check that the last page and an out-of-range page behave as documented; check `size` limits (0, negative, above maximum). If the API is for clients that page through changing data, suggest cursor-based pagination.

**Interview answer.** "For pagination I test boundaries, limits and consistency while data changes, which is where offset pagination breaks."

### 14. [A] Double-click creates two payments

**Problem.** A slow network makes users click "Pay" twice; two charges are created.

**Solution.** Test idempotency: send the same `POST /payments` twice with the same `Idempotency-Key` header and assert only one payment exists and both responses return the same payment ID. Also send two concurrent requests. If the API has no idempotency support, raise it as a defect with this test as evidence.

**Interview answer.** "For anything that moves money I test idempotency and concurrency, not just the happy path."

### 15. [I] Rate limiting is never tested

**Solution.** Send requests just under and just over the documented limit. Assert 429 with a `Retry-After` header above the limit, and that requests succeed again after waiting. Run this against a test environment only, and agree on it with the backend team first.

**Interview answer.** "I verify the limit, the 429 response, its headers and recovery, in a controlled environment."

### 16. [I] Chained requests: create, update, verify, delete

**Problem.** Write one Rest Assured test that creates a booking, updates it, verifies it and deletes it.

**Solution.**

```java
int id = given().spec(spec).body(newBooking()).post("/booking")
    .then().statusCode(200).extract().path("bookingid");

given().spec(authSpec).body(updated()).put("/booking/{id}", id)
    .then().statusCode(200).body("firstname", equalTo("Asha"));

given().spec(spec).get("/booking/{id}", id).then().body("totalprice", equalTo(4500));

given().spec(authSpec).delete("/booking/{id}", id).then().statusCode(201);
given().spec(spec).get("/booking/{id}", id).then().statusCode(404);
```

Each step asserts its own result, and the test cleans up after itself.

**Interview answer.** "I extract IDs from responses to chain calls, assert at each step, and verify deletion with a 404."

## SQL and data

### 17. [I] Find duplicate customers

```sql
SELECT LOWER(TRIM(email)) AS email, COUNT(*) AS copies
FROM customers
GROUP BY LOWER(TRIM(email))
HAVING COUNT(*) > 1;
```

Duplicates that differ only by case or spaces are a classic bug from missing normalisation; report it together with the sign-up path that allowed it.

### 18. [I] Deleted users still appear in reports

**Problem.** Users are soft-deleted (`deleted_at` is set) but still counted.

**Solution.** Every query in the report must filter `deleted_at IS NULL`. Test it: soft-delete a user with orders and check each report and API that should exclude them. Also check that unique constraints still allow a new user to register with the same email if the business wants that.

### 19. [A] Verify a data migration

**Problem.** 2 million orders move to a new schema this weekend.

**Solution.** Compare before and after: row counts per status, `SUM(amount)` per month, min and max dates, a checksum of key columns, and a random sample of 200 orders compared field by field. Test that the migration can be re-run safely and rolled back. Write the reconciliation queries before migration day.

## CI/CD and performance

### 20. [I] Credentials are in the test code

**Solution.** Move them to CI secrets and read them from environment variables (`process.env.QA_PASS` or `System.getenv("QA_PASS")`). Rotate the exposed passwords, because they are in Git history. Add a secret-scanning step to the pipeline.

### 21. [A] Flaky tests block every merge

**Solution.** A quarantine process: tag a flaky test `@quarantine`, run quarantined tests in a separate non-blocking job, create a ticket with an owner and a 2-week deadline, and track the count on a dashboard. A test that is not fixed by the deadline is rewritten or deleted. Never let quarantine become a graveyard.

### 22. [I] Your first load test

**Problem.** "Will the site handle 500 users on launch day?"

**Solution.** Agree on the scenario (browse, search, add to cart), target load and pass criteria first: for example, p95 response under 800 ms and error rate under 1% at 500 virtual users for 15 minutes. Then script it in k6 or JMeter, ramp up gradually, run against a production-like environment, and report p50, p95 and p99 latency, throughput and errors together with server CPU and memory. A load test without agreed pass criteria is just a graph.

## AI for QA

### 23. [A] Test a RAG answer bot

**Problem.** A bot answers questions from the company's policy documents (retrieval-augmented generation).

**Solution.** Test the two halves separately. **Retrieval:** for a golden set of questions, check the right document chunks come back (precision and recall of sources). **Generation:** check the answer only uses facts from the retrieved chunks (groundedness), cites its source, and says "I don't know" when the answer is not in the documents. Re-run the golden set when documents, prompts or models change.

### 24. [A] Test an AI agent's tool calls

**Problem.** An agent can call `refundOrder(orderId, amount)`.

**Solution.** Assert the tool calls, not just the final text: the right tool, the right arguments, no call when the user is not authorised, a confirmation step before refunds above a limit, and correct handling when the tool returns an error. Add adversarial prompts that try to trigger a refund for someone else's order.

### 25. [A] Test an MCP server

**Problem.** Your team built an MCP server that exposes test-management tools to AI agents.

**Solution.** Treat it like an API with a schema. Check that the tool list and input schemas match the documentation; call each tool with valid, invalid and missing arguments and assert clear errors; check permissions (a read-only token cannot call write tools); test timeouts and large responses; and run an end-to-end check where a real agent completes a task using the tools. Log every tool call so failures can be traced.

**Interview answer for 23 to 25.** "AI features still have deterministic parts: retrieval, tool calls, schemas and permissions. I test those strictly, then measure the non-deterministic parts with golden sets and thresholds."
