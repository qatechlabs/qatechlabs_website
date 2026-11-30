---
title: "QA Interview Question Bank (150 questions with model answers)"
description: "Manual, Selenium + Java, Playwright + TypeScript, API, SQL, Agile and scenario questions with the answers interviewers want to hear, tagged by experience level."
type: "Question bank"
access: "paid"
price: 799
pages: 10
topic: "Career"
contents:
  - "How to use this bank and answer like an experienced tester"
  - "Manual testing and test design: 25 questions"
  - "Selenium WebDriver and Java: 30 questions"
  - "TestNG, Maven, Jenkins and framework design: 15 questions"
  - "Playwright + TypeScript: 20 questions"
  - "API testing with Postman and Rest Assured: 20 questions"
  - "SQL and database testing: 12 questions"
  - "Agile, process and behavioural: 13 questions"
  - "Real-world scenario questions: 15 questions"
  - "Your framework explained: a script to adapt"
---

## How to use this bank

Levels: **[F]** fresher, **[M]** 2 to 5 years, **[S]** senior. Read the question, answer out loud first, then compare. Model answers are short on purpose: in an interview, give the short answer, then one real example from your project. Interviewers remember examples, not definitions.

Answer pattern for experience questions: **situation → what you did → result → what you learned.**

## Manual testing and test design

**1. [F] What is the difference between a test scenario, test case and test script?** Scenario: what to test ("verify checkout with coupon"). Test case: steps, data, expected result. Test script: automated code that executes a test case.

**2. [F] Explain boundary value analysis with an example.** For a field accepting 1 to 100: test 0, 1, 2, 99, 100, 101. Defects cluster at edges because developers write `<` instead of `<=`.

**3. [F] How do you decide severity and priority?** Severity from impact on users and data; priority from business urgency and release plans, agreed with the product owner. Example: payment failure is critical/P1; spelling mistake in the logo is minor/P1.

**4. [M] How do you test when there are no requirements?** Talk to the product owner and developers, study similar features and competitors, explore the app, write down assumptions as test scenarios and get them confirmed. Use risk to decide depth.

**5. [M] How do you prioritise test cases when time is short?** Risk-based: business-critical flows, recently changed areas, defect-prone modules, high-usage features first. Communicate what will not be tested.

**6. [F] Smoke vs sanity vs regression?** Smoke: is the build testable (broad, shallow). Sanity: does a specific change work (narrow). Regression: did the change break existing features.

**7. [M] A bug you reported is marked "cannot reproduce". What now?** Re-test on the latest build, check environment and data differences, add a video, logs and network capture, try to find the exact conditions, and pair with the developer to reproduce together.

**8. [M] What is defect leakage and how do you reduce it?** Bugs found after release that testing should have caught. Reduce with better requirement reviews, risk-based coverage, regression automation, production-like data and root-cause analysis of each escape.

**9. [F] What is the RTM and why use it?** Maps requirements to test cases and defects so you can show coverage and impact of a requirement change.

**10. [M] How do you estimate testing effort?** Break work into test design, data setup, execution cycles, regression, bug retesting and reporting; use past velocity; add buffer for risk; review with the team.

**11. [F] What is exploratory testing?** Simultaneous learning, design and execution guided by a charter and time box, with notes. Finds issues scripted tests miss.

**12. [M] How do you test a feature behind a feature flag?** Test with the flag on and off, switching mid-session, by user segment, and confirm no leakage of the feature when off. Include the flag state in bug reports.

**13. [F] State transition testing example?** Order: Created → Paid → Shipped → Delivered; also invalid transitions like Delivered → Paid must be rejected.

**14. [M] How would you test a search feature?** Exact, partial, case-insensitive matches; no results; special characters; very long input; filters and sort combined; pagination; performance with large data; relevance; SQL/script injection strings.

**15. [F] What do you include in a test summary report?** Scope, what was tested, results (passed/failed/blocked), open defects by severity, risks, recommendation (go/no-go).

**16. [M] What is the pesticide paradox?** Running the same tests repeatedly stops finding new bugs. Review and refresh tests, add exploratory sessions.

**17. [M] How do you ensure test data is good?** Production-like volume and variety, covers edge cases, isolated per test, refreshed regularly, masked if sourced from production.

**18. [S] How do you build a test strategy for a new product?** Understand business risks, architecture and release cadence; define levels and types of testing, the test pyramid, environments, data, tools, automation scope, entry/exit criteria and metrics; review with stakeholders.

**19. [F] What is compatibility testing?** Verifying behaviour across browsers, OS, devices and screen sizes.

**20. [M] How do you test an e-commerce checkout?** Cart totals, taxes, coupons, shipping rules, payment success/failure/timeouts, double submit, back button, session expiry, inventory changes during checkout, confirmations, refunds.

**21. [M] What would you do if a developer disagrees with your bug?** Reproduce with evidence, refer to the requirement or user impact, stay factual, involve the product owner to decide if it is still unclear.

**22. [S] What metrics do you track for quality?** Escaped defects, defect trends by module, automation coverage of critical flows, flaky test rate, cycle time from bug found to fixed. Avoid counting bugs per tester.

**23. [F] What is usability testing?** Evaluating how easy and pleasant the product is to use, usually by observing real users doing tasks.

**24. [M] How do you test emails and notifications?** Trigger conditions, content and personalisation, links, unsubscribe, timing, duplicates, rendering in clients; use test inboxes like Mailtrap.

**25. [S] How do you introduce shift-left in a team?** QA in refinement and three-amigos, testable acceptance criteria, contract reviews, unit/API test pairing, CI quality gates.

## Selenium WebDriver and Java

**26. [F] What is Selenium WebDriver?** A W3C-standard API that drives real browsers through browser-specific drivers, with bindings for Java, Python, C# and more.

**27. [F] Explain Selenium 4 architecture.** Client library sends W3C WebDriver protocol commands over HTTP to the browser driver (chromedriver), which controls the browser. Selenium Manager downloads drivers automatically.

**28. [F] findElement vs findElements?** findElement returns the first match or throws NoSuchElementException; findElements returns a list (possibly empty) and never throws.

**29. [F] Implicit vs explicit vs fluent wait?** Implicit: global wait for element presence. Explicit: wait for a specific condition on a specific element. Fluent: explicit with custom polling and ignored exceptions. Prefer explicit; do not mix with implicit.

**30. [M] How do you handle StaleElementReferenceException?** Re-locate the element after the DOM changes, wait for the refresh to finish, or use a retry wrapper around the action.

**31. [F] How do you handle dropdowns?** `Select` class for `<select>` tags (byVisibleText, byValue, byIndex); for custom dropdowns, click to open then click the option locator.

**32. [F] How do you switch to a frame and back?** `driver.switchTo().frame(nameOrIndexOrElement)` then `driver.switchTo().defaultContent()`.

**33. [F] How do you handle multiple windows?** Store the parent handle, loop through `getWindowHandles()`, switch to the new one, do the work, close it and switch back.

**34. [M] How do you handle a dynamic element whose ID changes?** Use stable attributes, partial matches (`contains`, `starts-with`), text-based XPath, or relationship with a stable nearby element.

**35. [M] How do you capture a screenshot on failure?** In a TestNG listener `onTestFailure`, cast driver to `TakesScreenshot`, save and attach to the report.

**36. [M] What is the Page Object Model and why use it?** One class per page with locators and actions; tests call methods. Reduces duplication and makes locator changes a one-place fix.

**37. [M] Page Factory vs POM?** Page Factory is a Selenium helper using `@FindBy` and `initElements` for lazy element init; POM is the design pattern. Many teams now prefer plain By locators to avoid stale proxies.

**38. [M] How do you run tests in parallel with Selenium?** TestNG `parallel` setting with a `ThreadLocal<WebDriver>` so each thread has its own driver; or Selenium Grid for multiple machines and browsers.

**39. [M] What is Selenium Grid?** Hub (router) distributing tests to nodes with different browsers and OS for parallel and cross-browser runs; Selenium 4 supports standalone, hub-node and distributed modes and Docker images.

**40. [F] How do you handle alerts?** `driver.switchTo().alert()` then `accept()`, `dismiss()`, `getText()`, `sendKeys()`.

**41. [M] How do you click an element that is not clickable normally?** Wait for overlays to disappear, scroll into view, use Actions; as last resort, JavaScriptExecutor click (and note it bypasses real user behaviour).

**42. [M] How do you upload and download files?** Upload: `sendKeys` the file path to the `<input type=file>`. Download: set browser preferences for the download directory and verify the file appears.

**43. [F] What are the OOP concepts and where do you use them in a framework?** Encapsulation: private locators with public methods in page classes. Inheritance: BasePage/BaseTest. Polymorphism: method overloading in utilities, WebDriver interface with different browser classes. Abstraction: interfaces like WebDriver, abstract base classes.

**44. [F] Why is String immutable?** For security, caching (string pool), thread safety and hash code stability.

**45. [F] `==` vs `equals()`?** `==` compares references; `equals()` compares content (for String and properly implemented classes).

**46. [F] ArrayList vs LinkedList vs HashSet vs HashMap?** ArrayList: indexed, fast reads. LinkedList: fast inserts/removes. HashSet: unique, unordered. HashMap: key-value, unordered, one null key.

**47. [M] Checked vs unchecked exceptions?** Checked must be handled or declared (IOException); unchecked are RuntimeExceptions (NullPointerException). Selenium exceptions are unchecked.

**48. [M] What is the use of `static` in your framework?** Shared utilities and constants. Avoid static WebDriver because it breaks parallel runs.

**49. [M] How do you read test data from Excel?** Apache POI: Workbook → Sheet → Row → Cell, wrapped in a utility that returns `Object[][]` for a DataProvider.

**50. [M] How do you read config like URL and browser?** Properties file loaded once in a config reader, overridable by Maven `-D` system properties or environment variables in CI.

**51. [M] How do you handle authentication pop-ups?** Pass credentials in the URL for basic auth where allowed, or use Selenium 4 CDP/BiDi `register` for basic auth on Chromium.

**52. [M] How do you verify broken links?** Collect all `href`s, send HEAD requests with `HttpURLConnection`, report codes of 400 and above.

**53. [S] What would you change in a slow, flaky Selenium suite?** Remove sleeps, use explicit waits, isolate test data, move setup to APIs, parallelise with ThreadLocal, quarantine and fix flaky tests with root-cause tracking, reduce UI tests for rules better tested at API level.

**54. [M] JavaScriptExecutor uses?** Scroll, click hidden-but-needed elements, read values, change attributes for testing, check `document.readyState`.

**55. [M] How do you test with headless browsers?** ChromeOptions `--headless=new`, fixed window size; compare with headed runs for layout-sensitive tests.

## TestNG, Maven, Jenkins and framework design

**56. [F] TestNG annotations order?** BeforeSuite → BeforeTest → BeforeClass → BeforeMethod → Test → AfterMethod → AfterClass → AfterTest → AfterSuite.

**57. [F] Hard vs soft assert?** Hard stops at first failure; soft collects failures until `assertAll()`.

**58. [M] DataProvider vs Parameters?** DataProvider supplies multiple data sets from code/files to one test; Parameters inject single values from testng.xml.

**59. [M] How do you re-run failed tests?** `IRetryAnalyzer` (attached via annotation transformer) or run `testng-failed.xml`. Track retries as flakiness signals.

**60. [M] How do you group tests?** `groups = {"smoke"}` and include/exclude groups in testng.xml or `-Dgroups` in Maven.

**61. [F] What is Maven and pom.xml?** Build and dependency tool; pom.xml defines dependencies, plugins (Surefire for tests) and build lifecycle (`mvn clean test`).

**62. [M] How do you trigger tests in Jenkins?** Jenkins job (freestyle or pipeline) pulls from Git, runs `mvn test` with parameters, publishes TestNG/Extent/Allure reports, scheduled nightly and triggered by webhooks on commits.

**63. [M] Explain a Jenkinsfile for tests.** Stages: checkout, build, test (`mvn clean test -Dbrowser=chrome`), publish reports in `post { always { ... } }`, notify on failure.

**64. [M] Which reports have you used?** Extent Reports (custom HTML with screenshots), Allure (steps, attachments, history), TestNG default reports.

**65. [S] Explain your framework architecture.** Layers: config, driver factory (ThreadLocal), page objects, test data, utilities, listeners, reports, tests; CI pipeline. (See the last section for a script.)

**66. [M] Hybrid framework?** Combination of data-driven, keyword-driven and POM approaches; most real frameworks are hybrids.

**67. [M] How do you manage environments?** Config per environment selected by a parameter; secrets from CI credentials; base URLs never hard-coded.

**68. [M] How do you log?** Log4j2/SLF4J with levels, logs per test attached to reports on failure.

**69. [S] How do you decide what to automate?** High-value, stable, repetitive regression of critical flows; data-heavy checks; not one-off, rapidly changing or highly visual subjective checks.

**70. [S] How do you measure automation success?** Time saved per release, escaped defects in automated areas, pipeline duration, flaky rate, how often failures find real bugs.

## Playwright + TypeScript

**71. [F] Why Playwright over Selenium?** Auto-waiting, web-first assertions, one API for Chromium/Firefox/WebKit, built-in API testing, tracing, parallelism and fixtures out of the box, fast and less flaky.

**72. [F] What are locators in Playwright and which do you prefer?** Lazy, retrying handles to elements. Prefer `getByRole`, `getByLabel`, `getByText`, `getByTestId` over CSS/XPath for resilience and accessibility.

**73. [F] What is auto-waiting?** Before actions Playwright waits for the element to be attached, visible, stable, enabled and receiving events.

**74. [F] What are web-first assertions?** `expect(locator).toHaveText()` etc. retry until the condition is met or timeout.

**75. [M] What are fixtures?** Reusable setup/teardown units injected into tests (`page`, `request`, custom ones like `loginPage`, `adminUser`), scoped per test or per worker.

**76. [M] How do you handle login once for all tests?** A setup project logs in and saves `storageState` to a file; other projects reuse it.

**77. [M] How do you do API testing in Playwright?** `request` fixture or `request.newContext()` for GET/POST/PUT/DELETE with assertions; also to create test data before UI steps.

**78. [M] How do you mock network calls?** `page.route()` with `route.fulfill()` for fake responses, `route.abort()` to block, `route.continue()` to modify requests.

**79. [M] How do you debug a failing test?** `--debug`, UI mode, `page.pause()`, trace viewer (`trace: 'on-first-retry'`), screenshots and videos on failure.

**80. [M] Parallelism in Playwright?** Tests in different files run in parallel workers by default; `fullyParallel` for tests within files; `--shard` to split across CI machines.

**81. [M] How do you handle new tabs and pop-ups?** `const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()])`.

**82. [M] How do you handle frames?** `page.frameLocator('#id').getByRole(...)`.

**83. [M] How do you run tests on multiple browsers and devices?** `projects` in config with `devices['Desktop Chrome']`, `devices['iPhone 14']` etc.

**84. [M] TypeScript `interface` vs `type`?** Both describe shapes; interfaces can be extended and merged, types support unions and intersections. Use interfaces for objects like page models and test data.

**85. [M] What does `async/await` do?** Lets you write asynchronous code that reads top to bottom; every Playwright action returns a Promise you must `await`. Missing `await` is the top cause of flaky Playwright tests.

**86. [M] How do you do visual testing?** `expect(page).toHaveScreenshot()` with baseline images per platform, masks for dynamic areas and thresholds.

**87. [S] How do you use AI with Playwright?** Generate first drafts of tests and page objects from steps, use Playwright MCP to let an agent explore the app, review and refactor with AI, always review the output and keep humans owning assertions.

**88. [M] How do you structure a Playwright project?** `tests/`, `pages/`, `fixtures/`, `data/`, `utils/`, `playwright.config.ts`, environment files, CI workflow.

**89. [M] How do you tag and filter tests?** Tags in titles or the `tag` option (`@smoke`), run with `--grep @smoke` or `--grep-invert @slow`.

**90. [S] How would you migrate a Selenium suite to Playwright?** Start with new tests in Playwright, migrate highest-value flaky flows first, reuse page object knowledge, replace waits with web-first assertions, run both in CI during transition, decommission Selenium tests as coverage is matched.

## API testing

**91. [F] What is REST?** Architectural style using resources identified by URLs, HTTP methods for actions, stateless requests and representations like JSON.

**92. [F] PUT vs PATCH?** PUT replaces the whole resource; PATCH updates specific fields.

**93. [F] 401 vs 403?** 401: not authenticated. 403: authenticated but not allowed.

**94. [F] What do you validate in an API response?** Status code, headers, schema, field values, business logic, response time, and side effects in the database.

**95. [M] How do you chain requests in Postman?** Save values from one response into variables in the Tests tab (`pm.environment.set`) and use `{{variable}}` in the next request.

**96. [M] What is idempotency and how do you test it?** Repeating a request has the same effect as once. Send the same PUT/DELETE twice and verify state; for POST, test idempotency keys if supported.

**97. [M] How do you test authentication with tokens?** Valid, missing, expired, malformed and other-user tokens; token refresh flow; token not leaked in URLs or logs.

**98. [M] How do you validate JSON schema?** Postman `pm.response.to.have.jsonSchema(schema)`; Rest Assured `matchesJsonSchemaInClasspath`; Playwright with a validator like Ajv or Zod.

**99. [M] Rest Assured: given/when/then?** given: request setup (headers, body, auth); when: method and endpoint; then: assertions on the response.

**100. [M] How do you deserialise a response in Rest Assured?** `response.as(User.class)` using Jackson with POJOs.

**101. [M] What are request and response specifications?** Reusable builders for common request settings and response expectations to avoid duplication.

**102. [M] How do you test pagination?** First/last/middle pages, page size limits, beyond last page, sort stability, total counts.

**103. [M] What is contract testing?** Verifying that provider and consumer agree on the API contract (e.g. Pact, schema checks in CI) so changes do not break clients.

**104. [S] What is your API automation framework design?** Config, endpoints/routes, payload builders and POJOs, specs, tests with assertions only, data factories, reporting, CI. Tests are independent and create their own data.

**105. [M] SOAP vs REST?** SOAP: XML, strict WSDL contract, built-in standards. REST: lighter, flexible formats (mostly JSON), uses HTTP semantics.

**106. [M] What is a mock server and when do you use it?** Simulates an API that is not ready or unstable, for parallel development and testing error cases.

**107. [M] How do you test rate limiting?** Send requests above the limit, expect 429 with `Retry-After`, confirm normal service after the window.

**108. [M] What is Newman?** Postman's command-line runner for running collections in CI with reporters.

**109. [S] How do you test microservices?** Contract tests between services, component tests with mocked dependencies, a small set of end-to-end flows, observability checks.

**110. [M] GraphQL vs REST testing?** One endpoint, queries specify fields; test query and mutation validation, authorisation per field, depth/complexity limits and error formats.

## SQL and database testing

**111. [F] What is a primary key vs foreign key?** Primary key uniquely identifies a row; foreign key references another table's primary key to enforce relationships.

**112. [F] INNER vs LEFT JOIN?** INNER returns matching rows only; LEFT returns all rows from the left table with NULLs where there is no match.

**113. [F] WHERE vs HAVING?** WHERE filters rows before grouping; HAVING filters groups after aggregation.

**114. [M] Second highest salary?** `SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp);` or `DENSE_RANK()`.

**115. [M] Find duplicates?** `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;`

**116. [M] DELETE vs TRUNCATE vs DROP?** DELETE removes rows (can filter, can roll back); TRUNCATE removes all rows quickly; DROP removes the table.

**117. [M] What do you check in database testing?** Data saved correctly after UI/API actions, constraints, defaults, triggers, transactions and rollbacks, migrations, data integrity across tables.

**118. [M] What is a transaction and ACID?** A unit of work that is Atomic, Consistent, Isolated, Durable.

**119. [M] What is an index and how does it affect testing?** Speeds up reads; test performance of queries with realistic volumes and check slow queries.

**120. [M] How do you verify data migration?** Row counts, checksums, sample comparisons, transformation rules, nulls and defaults, referential integrity, application behaviour on migrated data.

**121. [F] What is normalisation?** Organising tables to reduce duplication and anomalies (1NF, 2NF, 3NF).

**122. [M] Window functions example?** `ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)` to rank within groups.

## Agile, process and behavioural

**123. [F] What is your role in a sprint?** Clarify stories, estimate, design and execute tests, automate, report bugs, participate in ceremonies, sign off stories.

**124. [M] How do you handle a story arriving on the last day?** Raise the risk, test the critical paths first, agree with the PO what is done, carry the rest with clear notes, discuss in retro.

**125. [M] Tell me about a critical bug you found.** Use STAR: the situation, how you found it (technique), impact, how you reported it, what changed afterwards.

**126. [M] How do you handle conflicts with developers?** Focus on user impact and evidence, never personal; collaborate on reproduction; escalate decisions to the PO.

**127. [M] How do you stay updated?** Official docs and release notes, communities, building side projects, courses like QA Tech Labs' library, conference talks.

**128. [S] How do you mentor juniors?** Pairing, code reviews of tests, clear examples, small ownership areas, feedback on bug reports.

**129. [M] Why are you leaving your current job?** Positive: growth in automation or a new domain, never criticise the employer.

**130. [M] Where do you see yourself in 3 years?** SDET or QA lead role, owning test strategy and frameworks, mentoring, learning AI-assisted testing.

**131. [F] What is DevOps and CI/CD for QA?** Automating build, test and deploy; QA provides fast reliable automated checks as pipeline quality gates.

**132. [M] What did you automate and what was the impact?** Give numbers: "Automated 180 regression cases, cutting regression from 3 days to 40 minutes in Jenkins."

**133. [M] How do you deal with flaky tests?** Track them, quarantine with tickets, find root causes (waits, data, order dependence, environment), fix, then restore. Never ignore.

**134. [S] How do you report quality to leadership?** Short status: risks, trends, release readiness, what is blocking, with a clear recommendation.

**135. [M] Questions to ask the interviewer?** Team structure, release process, how quality is owned, automation maturity, biggest quality challenge.

## Real-world scenario questions

**136. Production bug found right after release, what do you do?** Reproduce and assess impact, inform the team, help with a hotfix and its verification, add a regression test, run a blameless root-cause review.

**137. You have 2 hours to test a release. Plan?** Smoke critical flows, test the changed areas, run automation, check high-risk integrations, communicate uncovered areas and risk.

**138. Test a login page with OTP.** OTP delivery, expiry, reuse, wrong OTP attempts and lockout, resend limits, rate limits, multiple devices, accessibility of the input, OTP not in logs.

**139. Test a payment gateway integration.** Success, failure, timeout, user cancels, double clicks, refresh during payment, webhook delays, signature verification, refunds, currency and amount tampering.

**140. Test a file upload feature.** Allowed and disallowed types, size limits, empty file, renamed extensions, special characters in names, virus scanning, concurrent uploads, progress and cancel, permissions on the uploaded file.

**141. How would you test a lift (elevator)?** Functional (buttons, floors, doors), safety (overload, door obstruction, power failure), performance (wait times at peak), usability (braille, sounds), negative (pressing all buttons).

**142. A test passes locally but fails in CI.** Compare environment, browser versions, headless mode, screen size, timing, data, parallel execution and secrets; use CI traces and screenshots.

**143. How would you test an API that has no documentation?** Explore with the browser network tab, ask developers, infer contracts, test status codes, validation and auth systematically, document as you go.

**144. Requirements changed in the middle of the sprint.** Assess impact on tests and timeline, update cases and automation, communicate risk, agree scope with the PO.

**145. Test a "forgot password" feature.** Valid/invalid emails, response does not reveal account existence, token expiry and single use, strong password rules, old sessions invalidated, emails correct, rate limits.

**146. Test a search with autocomplete.** Debounce, keyboard navigation, highlighting, special characters, no results, slow network, accessibility announcements, XSS in suggestions.

**147. How would you test a chatbot built with AI?** Accuracy against expected answers, hallucinations, refusal of out-of-scope requests, prompt injection, harmful content, tone, latency, fallback to humans, regression with an eval set.

**148. Test an "Add to cart" button.** Single and multiple adds, stock limits, price and quantity updates, guest vs logged-in, persistence after login, rapid clicks, accessibility, analytics events.

**149. Test a report export to Excel.** Data correctness vs screen, filters applied, large exports, special characters and dates, formulas injection (`=CMD`), permissions, file naming and encoding.

**150. You found a bug at 6 PM before a 9 AM release. What do you do?** Assess severity and evidence quickly, inform the lead and PO immediately with facts, let the team decide go/no-go, help verify a fix or document the known issue.

## Your framework explained: a script to adapt

> "In my current project we test a [domain] web application. I built a hybrid framework using Selenium WebDriver with Java [or Playwright with TypeScript], TestNG and the Page Object Model, built with Maven.
>
> At the bottom is a config layer that reads environment and browser settings from properties files, overridable from Jenkins. A driver factory creates the browser and keeps it in a ThreadLocal so we can run in parallel. Each page has a page class with private locators and public action methods. Test data comes from JSON and Excel through DataProviders, and we create most setup data through APIs to keep UI tests short.
>
> Tests contain only steps and assertions. Listeners capture screenshots and logs on failure and attach them to Extent [Allure] reports. The suite runs in Jenkins on every merge to the main branch and nightly on three browsers; smoke runs in 8 minutes and full regression in about 40.
>
> One improvement I made was [a real example: replacing sleeps with explicit waits and cutting flaky failures from 12% to under 2%]."

Replace the brackets with your truth. Never claim what you have not done; interviewers dig.
