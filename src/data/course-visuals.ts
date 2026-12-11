/**
 * What each course looks like in motion: the icon of its main tool and a short scripted
 * scene of the real work (lines that appear one by one). Tool marks come from the
 * simple-icons set; courses without one tool get a drawn glyph.
 */
import { siSelenium, siPostman, siCucumber, siK6, siAppium, siPostgresql, siOpenjdk } from 'simple-icons';

export type Line = { k: 'cmd' | 'code' | 'ok' | 'bad' | 'note' | 'q' | 'a'; t: string };
export type Visual = { icon: { path: string; color: string; stroke?: boolean }; tool: string; file: string; special?: 'chart' | 'phone' | 'pipe' | 'browser'; lines: Line[] };

const glyph = {
  // Drawn glyphs (24px grid, stroked)
  bugLens: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm4.8 11.3L20 20M8.3 9.2h4.4M8 11.8h5M10.5 7.4v6.4',
  masks: 'M3 5.5c2 1 4.5 1 7 0v5.2a3.5 3.5 0 0 1-7 0V5.5Zm2 3h1.2m1.6 0H9M5.2 11c.9.8 1.7.8 2.6 0M13 9.5c2.3.9 5 .9 8-.3v5.3a4 4 0 0 1-8 0v-5Zm2.2 3.2h1.3m2 0h1.3M15.4 16.6c1-.9 2.2-.9 3.2 0',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6.5 11.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z',
  talk: 'M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm15 4h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2v2l-3-2h-4',
  layers: 'M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
};
const g = (path: string, color: string) => ({ path, color, stroke: true });
const b = (i: { path: string }, color: string) => ({ path: i.path, color });

export const visuals: Record<string, Visual> = {
  'manual-testing-foundations': { icon: g(glyph.bugLens, '#f0b860'), tool: 'Test cases and bug reports', file: 'checkout · test cases', lines: [
    { k: 'ok', t: 'TC-01  Sign in with a valid user' }, { k: 'ok', t: 'TC-02  Wrong password shows an error' }, { k: 'bad', t: 'TC-03  Coupon can be applied twice' },
    { k: 'note', t: 'BUG-142 raised: steps, expected, actual, screenshot' }, { k: 'ok', t: 'Retested after the fix: closed' } ] },
  'selenium-java-automation': { icon: b(siSelenium, '#43B02A'), tool: 'Selenium WebDriver', file: 'LoginTest.java', special: 'browser', lines: [
    { k: 'code', t: 'driver.get("https://shop.test/login");' }, { k: 'code', t: 'find(By.id("email")).sendKeys(user);' }, { k: 'code', t: 'find(By.id("signin")).click();' },
    { k: 'code', t: 'assertTrue(home.isDisplayed());' }, { k: 'ok', t: 'LoginTest passed on Chrome' } ] },
  'playwright-typescript-automation': { icon: g(glyph.masks, '#45ba4b'), tool: 'Playwright', file: 'checkout.spec.ts', lines: [
    { k: 'code', t: "await page.goto('/cart');" }, { k: 'code', t: "await page.getByRole('button', { name: 'Pay' }).click();" }, { k: 'code', t: "await expect(page.getByText('Order placed')).toBeVisible();" },
    { k: 'ok', t: 'chromium  passed  2.1 s' }, { k: 'ok', t: 'firefox   passed  2.6 s' }, { k: 'ok', t: 'webkit    passed  2.4 s' } ] },
  'api-testing-postman': { icon: b(siPostman, '#FF6C37'), tool: 'Postman', file: 'POST  /api/orders', lines: [
    { k: 'cmd', t: '{ "item": "QA-101", "qty": 2 }' }, { k: 'ok', t: '201 Created   184 ms' }, { k: 'code', t: '{ "orderId": 5521, "status": "PLACED" }' },
    { k: 'ok', t: 'Test: status code is 201' }, { k: 'bad', t: 'Test: qty -1 is rejected (got 201)' }, { k: 'note', t: 'Bug found in the API before the UI exists' } ] },
  'rest-api-automation-java': { icon: b(siOpenjdk, '#f29111'), tool: 'Rest Assured + Java', file: 'OrderApiTest.java', lines: [
    { k: 'code', t: 'given().body(order)' }, { k: 'code', t: '.when().post("/orders")' }, { k: 'code', t: '.then().statusCode(201)' }, { k: 'code', t: '.body("status", equalTo("PLACED"));' },
    { k: 'ok', t: 'OrderApiTest passed' }, { k: 'ok', t: 'Runs in Jenkins on every commit' } ] },
  'cucumber-bdd': { icon: b(siCucumber, '#23D96C'), tool: 'Cucumber', file: 'checkout.feature', lines: [
    { k: 'note', t: 'Scenario: Pay with a saved card' }, { k: 'ok', t: 'Given a signed-in customer with one item in the cart' }, { k: 'ok', t: 'When they pay with the saved card' },
    { k: 'ok', t: 'Then the order is placed' }, { k: 'ok', t: 'And a confirmation email is sent' } ] },
  'ai-for-testers': { icon: g(glyph.spark, '#c9b6ff'), tool: 'AI agents and MCP', file: 'agent session', lines: [
    { k: 'q', t: 'Write a Playwright test for the checkout page' }, { k: 'code', t: "test('pays with a saved card', async ({ page }) => {" }, { k: 'code', t: "  await page.getByRole('button', { name: 'Pay' }).click();" },
    { k: 'note', t: 'You review it: the assertion is missing' }, { k: 'code', t: "  await expect(page.getByText('Order placed')).toBeVisible();" }, { k: 'ok', t: 'Passed, and you can explain every line' } ] },
  'sql-database-testing': { icon: b(siPostgresql, '#6f9bf5'), tool: 'SQL', file: 'query.sql', lines: [
    { k: 'code', t: 'SELECT o.id, c.name, o.total' }, { k: 'code', t: 'FROM orders o JOIN customers c ON c.id = o.customer_id' }, { k: 'code', t: 'WHERE o.total < 0;' },
    { k: 'bad', t: '5521  |  Asha R.  |  -499.00' }, { k: 'note', t: '1 row: an order with a negative total' } ] },
  'performance-testing-jmeter-k6': { icon: b(siK6, '#9d8cff'), tool: 'k6 and JMeter', file: 'k6 run checkout.js', special: 'chart', lines: [
    { k: 'cmd', t: 'ramping to 500 virtual users' }, { k: 'ok', t: 'http_req_duration  p(95) = 412 ms' }, { k: 'bad', t: 'at 400 users  p(95) = 2.8 s' }, { k: 'note', t: 'Bottleneck found: the payment service' } ] },
  'appium-mobile-automation': { icon: b(siAppium, '#EE376D'), tool: 'Appium', file: 'LoginTest · Android', special: 'phone', lines: [
    { k: 'code', t: 'driver.findElement(AppiumBy.accessibilityId("email"))' }, { k: 'code', t: '.sendKeys(user);' }, { k: 'code', t: 'tap("Sign in");' }, { k: 'ok', t: 'Passed on Android 15' }, { k: 'ok', t: 'Passed on iOS 19' } ] },
  'sdet-interview-bootcamp': { icon: g(glyph.talk, '#f0b860'), tool: 'Mock interviews', file: 'mock interview', lines: [
    { k: 'q', t: 'Walk me through your framework.' }, { k: 'a', t: 'Page objects, fixtures for login, API setup for test data.' }, { k: 'q', t: 'How do you fix a flaky test?' },
    { k: 'a', t: 'Find the real wait, remove the sleep, prove it with 50 runs.' }, { k: 'ok', t: 'Feedback: clear, with a real example' } ] },
  'full-stack-testing': { icon: g(glyph.layers, '#e8c488'), tool: 'The whole stack', file: '20 weeks, one project', special: 'pipe', lines: [
    { k: 'ok', t: 'Manual test design and bug reports' }, { k: 'ok', t: 'SQL and API checks with Postman' }, { k: 'ok', t: 'Playwright UI and API automation' }, { k: 'ok', t: 'Load test with k6, pipeline in CI' }, { k: 'ok', t: 'Capstone on your GitHub, interview ready' } ] },
};
