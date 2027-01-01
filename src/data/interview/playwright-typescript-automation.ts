/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'Course kick-off and setup': [
    ['What is Node.js and why does Playwright need it?', 'Node.js is a JavaScript runtime that runs JS outside the browser. Playwright Test is an npm package, so the test runner, your test code and the browser-driving library all run on Node.'],
    ['What is the difference between npm and npx?', 'npm installs and manages packages listed in package.json. npx runs a package binary (for example npx playwright test) without installing it globally, using the project-local version first.'],
    ['What does an SDET do differently from a manual tester?', 'An SDET writes and maintains automated tests and frameworks as code, reviews developer code for testability, and owns CI quality gates, while still applying testing thinking to decide what is worth testing.'],
  ],
  'Variables and data types': [
    ['Difference between let, const and var?', 'var is function-scoped and hoisted, so it leaks out of blocks. let and const are block-scoped. const cannot be reassigned, but an object or array held in a const can still be mutated.'],
    ['What is the difference between null and undefined?', 'undefined means a value was never assigned (default for missing variables, properties and return values). null is an intentional "no value" that a developer sets explicitly.'],
    ['What are primitive types in JavaScript?', 'string, number, bigint, boolean, undefined, null and symbol. Primitives are copied by value; objects and arrays are copied by reference.'],
  ],
  'Operators and conditions': [
    ['Difference between == and ===?', '== compares after type coercion, so "1" == 1 is true. === compares value and type without coercion, so "1" === 1 is false. In tests always use === to avoid surprises.'],
    ['What are truthy and falsy values?', 'Falsy values are false, 0, -0, 0n, "", null, undefined and NaN. Everything else is truthy, including "0", [] and {}. This matters when checking optional test data.'],
    ['When do you use the ternary operator?', 'For a short either/or value, e.g. const env = isCI ? "staging" : "local". For multi-step logic an if/else is more readable.'],
  ],
  'Loops': [
    ['Difference between for...of and for...in?', 'for...of iterates values of an iterable (arrays, strings, maps). for...in iterates enumerable property keys of an object. Use for...of for arrays.'],
    ['Why is forEach a problem with async/await?', 'forEach does not wait for async callbacks, so the loop finishes before the awaited work. Use for...of with await for sequential steps or Promise.all for parallel ones.'],
    ['How would you stop a loop early once a failed test is found?', 'Use a for or for...of loop with break, or use array.find / array.some which stop at the first match.'],
  ],
  'Functions': [
    ['Difference between a function declaration and an arrow function?', 'Declarations are hoisted and have their own this. Arrow functions are not hoisted, have shorter syntax and take this from the surrounding scope, which is why they are common in callbacks.'],
    ['What is a closure?', 'A function that remembers variables from the scope where it was created, even after that scope has finished. Used for counters, memoisation and factory helpers.'],
    ['What are default parameters?', 'Values used when an argument is missing, e.g. function login(user = "standard_user"). They make test helpers easier to call.'],
  ],
  'Arrays': [
    ['Difference between map, filter and reduce?', 'map transforms every element into a new array of the same length, filter keeps elements that pass a condition, reduce folds the array into one value such as a total or an object.'],
    ['Difference between slice and splice?', 'slice returns a copy of part of an array and does not change the original. splice adds or removes elements in place and mutates the original.'],
    ['How do you remove duplicates from an array?', 'const unique = [...new Set(arr)]. A Set only keeps unique values, and spreading converts it back to an array.'],
  ],
  'Objects and JSON': [
    ['What is destructuring?', 'Unpacking values from objects or arrays into variables: const { email, password } = user. It keeps test code short and readable.'],
    ['Shallow copy vs deep copy?', 'Spread ({...obj}) copies only the top level; nested objects are still shared. structuredClone(obj) makes a deep copy, which is safer when tests modify nested test data.'],
    ['Difference between JSON.parse and JSON.stringify?', 'stringify turns an object into a JSON string (for request bodies, files). parse turns a JSON string back into an object (for API responses, test data files).'],
  ],
  'Strings and dates for test data': [
    ['How do you generate a unique email for every test run?', 'Combine a timestamp or random value: `user_${Date.now()}@test.com`, or use a library like Faker. Unique data avoids collisions when tests run in parallel.'],
    ['What is a regular expression and where do testers use it?', 'A pattern for matching text. Testers use it to validate formats (emails, order IDs) and in assertions like expect(page).toHaveURL(/dashboard/).'],
    ['How do you extract a number from text like "Total: ₹1,499"?', 'Remove non-digits and convert: Number(text.replace(/[^0-9.]/g, "")). Then assert on the number, not the formatted string.'],
  ],
  'Asynchronous JavaScript': [
    ['What is a Promise?', 'An object representing a value that will be available later. It is pending, then fulfilled with a value or rejected with an error. Every Playwright action returns a Promise.'],
    ['What is the event loop, in simple terms?', 'JavaScript runs one thing at a time. Slow work (network, timers) is handed off, and its callback is queued. The event loop runs queued callbacks when the call stack is empty.'],
    ['Why is browser automation asynchronous?', 'The test talks to a separate browser process over a protocol. Each command takes time to travel and complete, so the API returns Promises that you await.'],
  ],
  'async / await': [
    ['What happens if you forget await before a Playwright action?', 'The test moves on before the action finishes, causing flaky failures or "Target closed" errors. Playwright and the @typescript-eslint/no-floating-promises rule help catch this.'],
    ['Difference between Promise.all and Promise.allSettled?', 'Promise.all rejects as soon as one promise rejects. allSettled waits for all and returns each result with its status, useful when you want every outcome.'],
    ['How do you handle errors with async/await?', 'Wrap awaited calls in try/catch, or let the test fail and rely on the runner to report it. In tests, avoid swallowing errors in catch blocks.'],
  ],
  'Modules and npm': [
    ['Difference between dependencies and devDependencies?', 'dependencies are needed at runtime by the app; devDependencies are only needed for development and testing. @playwright/test belongs in devDependencies.'],
    ['Named export vs default export?', 'A module can have many named exports (import { LoginPage }) and one default export (import LoginPage). Named exports are preferred in frameworks because names stay consistent.'],
    ['What is package-lock.json for?', 'It records the exact installed versions of every package so every machine and CI run installs the same tree. Commit it, and use npm ci in pipelines.'],
  ],
  'TypeScript basics': [
    ['Why use TypeScript for test automation?', 'Types catch mistakes before running tests (wrong property names, wrong argument types), give better autocomplete in the IDE, and make large frameworks easier to refactor safely.'],
    ['What is type inference?', 'TypeScript works out the type from the value, e.g. const count = 5 is a number. You only annotate where inference is not enough, like function parameters.'],
    ['What does tsconfig.json control?', 'Compiler options such as target JS version, module system, strict mode and which files to include. Playwright reads it for path aliases and strictness.'],
  ],
  'Types, interfaces and enums': [
    ['Interface vs type alias?', 'Both describe shapes. Interfaces can be extended and merged, which suits object models. Type aliases can also express unions and primitives, e.g. type Env = "qa" | "prod".'],
    ['What is a union type and a literal type?', 'A union allows one of several types (string | number). A literal type restricts to exact values ("chromium" | "firefox"), catching typos in config at compile time.'],
    ['Difference between any and unknown?', 'any switches off type checking. unknown accepts any value but forces you to narrow it before use, so it is the safe choice for API responses.'],
  ],
  'Classes and OOP in TypeScript': [
    ['Explain the four OOP pillars with a framework example.', 'Encapsulation: locators are private inside a page class. Inheritance: LoginPage extends BasePage. Polymorphism: each page overrides an isLoaded() method. Abstraction: tests call login() without knowing the steps.'],
    ['What are access modifiers?', 'public (anyone), private (only inside the class), protected (the class and subclasses), plus readonly for values that must not change after construction.'],
    ['Abstract class vs interface?', 'An abstract class can hold shared implementation and cannot be instantiated. An interface only describes a contract. Use an abstract BasePage for shared code and interfaces for data models.'],
    ['Where should a page object set its locators?', 'Inside the constructor, for example this.submit = page.getByRole("button", { name: "Submit" }). A field written as submit = this.page.getByRole(...) with a constructor(private page) shortcut can run before page is set. Since Playwright 1.65 follows the TypeScript default, that pattern can crash.'],
  ],
  'Generics and utility types': [
    ['What are generics?', 'Type parameters that make code reusable while keeping types, e.g. async function getJson<T>(res): Promise<T>. The caller decides T, so the response is typed.'],
    ['What do Partial and Pick do?', 'Partial<User> makes every property optional, useful for overrides in test data factories. Pick<User, "email" | "password"> builds a type with only those keys.'],
    ['How do you type an API response in a test?', 'Define an interface for the body and parse with const body = (await res.json()) as User, or validate with a schema library so runtime matches the type.'],
  ],
  'TypeScript review and coding test': [
    ['Reverse a string without using reverse().', 'Loop from the end and build a new string, or use [...str].reduce((acc, ch) => ch + acc, ""). Explain time complexity O(n).'],
    ['Find the first non-repeating character in a string.', 'Count characters in a Map in one pass, then loop again and return the first character with count 1. O(n) time, O(k) space.'],
    ['Check whether two strings are anagrams.', 'Normalise case and spaces, then compare sorted characters or compare character count maps. Counting is O(n) and avoids sorting.'],
  ],
  'Playwright introduction and setup': [
    ['Why choose Playwright over Selenium?', 'Auto-waiting, web-first assertions, one API for Chromium, Firefox and WebKit, built-in test runner, parallelism, tracing and network control. Selenium has wider language and legacy support.'],
    ['What are browser, context and page in Playwright?', 'A browser is the launched engine. A context is an isolated incognito-like session with its own cookies and storage. A page is a tab inside a context. Each test gets a fresh context.'],
    ['What does playwright.config.ts contain?', 'testDir, timeouts, retries, workers, reporters, baseURL, use options (trace, screenshot, video) and projects for each browser or environment.'],
  ],
  'Locators the right way': [
    ['Which locator strategy does Playwright recommend and why?', 'User-facing locators: getByRole, getByLabel, getByText, then getByTestId. They match how users and assistive tech see the page, so they survive markup changes.'],
    ['Difference between page.locator() and page.$()?', 'locator() is lazy and re-queries the DOM every time it is used, with auto-waiting. $() returns an ElementHandle snapshot that can go stale. Prefer locators.'],
    ['How do you handle a strict mode violation?', 'It means the locator matched more than one element. Make it specific with filter({ hasText }), a parent locator, getByRole with name, or nth() as a last resort.'],
  ],
  'Actions': [
    ['What is auto-waiting?', 'Before an action Playwright waits until the element is attached, visible, stable, enabled and receives events. That removes most manual waits.'],
    ['Difference between fill() and pressSequentially()?', 'fill() sets the value in one go and fires input events. pressSequentially() types key by key, needed for fields with per-keystroke logic like autocomplete.'],
    ['How do you handle a dropdown?', 'For a native <select>, use selectOption by value, label or index. For a custom dropdown, click to open it and click the option by role or text.'],
  ],
  'Assertions': [
    ['What are web-first assertions?', 'Assertions like expect(locator).toBeVisible() that retry until the condition is met or the timeout expires. They avoid flakiness from checking too early.'],
    ['Hard vs soft assertions?', 'A hard assertion stops the test on failure. expect.soft records the failure and continues, useful when checking many fields on one page.'],
    ['Why is expect(await locator.isVisible()).toBe(true) a bad pattern?', 'isVisible() checks once with no retry, so it fails if the element appears a moment later. Use await expect(locator).toBeVisible() instead.'],
  ],
  'Frames, dialogs and new tabs': [
    ['How do you work inside an iframe?', 'Use page.frameLocator("#payment").getByLabel("Card number"). The frame locator scopes all further locators into that iframe.'],
    ['How do you handle a JavaScript alert?', 'Register page.on("dialog", d => d.accept()) before the action that triggers it. Playwright dismisses dialogs by default if no handler exists.'],
    ['How do you handle a link that opens a new tab?', 'const [newPage] = await Promise.all([context.waitForEvent("page"), link.click()]). Then work on newPage and close it when done.'],
  ],
  'Uploads, downloads and tables': [
    ['How do you upload a file?', 'await page.getByLabel("Upload").setInputFiles("data/invoice.pdf"). For a hidden input or a file chooser, use page.waitForEvent("filechooser").'],
    ['How do you verify a download?', 'const [download] = await Promise.all([page.waitForEvent("download"), button.click()]). Save with download.saveAs() and assert on the file name or content.'],
    ['How do you find a value in a dynamic table?', 'Locate the row by text: page.getByRole("row").filter({ hasText: "Order 1042" }), then read the right cell with getByRole("cell").nth(i).'],
  ],
  'Debugging tools': [
    ['How do you debug a test that fails only in CI?', 'Turn on trace: "on-first-retry", download the trace artifact and open it in the trace viewer to see DOM snapshots, network and console at each step.'],
    ['When should you not rely on Codegen?', 'Codegen is good for discovering locators, but its output lacks structure, assertions and reuse. Move the useful parts into page objects.'],
    ['What is UI mode?', 'npx playwright test --ui opens an interactive runner with a timeline, watch mode and locator picker, useful while writing and fixing tests.'],
  ],
  'Hooks, grouping and annotations': [
    ['Difference between beforeAll and beforeEach?', 'beforeAll runs once per worker before the tests in a file or describe; beforeEach runs before every test. Prefer beforeEach or fixtures to keep tests independent.'],
    ['How do you run only smoke tests?', 'Tag tests (test("checkout", { tag: "@smoke" }, ...)) and run npx playwright test --grep @smoke.'],
    ['What is test.fixme vs test.skip?', 'skip means the test should not run in this condition. fixme marks a known broken test that someone must fix, and Playwright does not run it.'],
  ],
  'Page Object Model': [
    ['Why use the Page Object Model?', 'It separates how to interact with a page from what the test checks. When the UI changes, you fix one class instead of many tests.'],
    ['Should assertions live in page objects?', 'Mostly no. Page objects expose actions and locators; tests own assertions. A small exception is a page-load check like expectLoaded().'],
    ['How do you model a component reused on many pages?', 'Create a component class (e.g. Header) and compose it into page classes, rather than inheriting from it.'],
  ],
  'Custom fixtures': [
    ['What is a fixture in Playwright?', 'A reusable setup/teardown unit injected into tests by name, like page or request. Custom fixtures created with test.extend can provide page objects, logged-in pages or test data.'],
    ['Test-scoped vs worker-scoped fixtures?', 'Test-scoped fixtures are created for every test. Worker-scoped ones are created once per worker process and shared, good for expensive setup like an auth token.'],
    ['Why are fixtures better than beforeEach?', 'They are lazy (only built when a test asks for them), composable, type-safe and clean up automatically after the use() call.'],
  ],
  'Config, environments and secrets': [
    ['How do you run the same tests on QA and staging?', 'Read an ENV variable to pick baseURL and credentials in playwright.config.ts, or define a project per environment.'],
    ['Where do you keep passwords and tokens?', 'Never in Git. Use a local .env file (gitignored) and CI secrets (GitHub Actions secrets, Jenkins credentials) injected as environment variables.'],
    ['What are projects in Playwright config?', 'Named configurations that run the same tests with different settings: browsers, devices, environments, or a setup project that others depend on.'],
  ],
  'Test data and authentication': [
    ['How do you avoid logging in through the UI in every test?', 'Log in once in a setup project, save storageState to a file, and set use.storageState so every test starts already signed in.'],
    ['How do you keep test data independent in parallel runs?', 'Create unique data per test (API calls or factories with unique values), and clean up after. Never share one user that tests modify.'],
    ['How do you deal with a flaky test?', 'Reproduce with --repeat-each, read the trace, fix the cause (missing wait on state, shared data, animation). Retries are a safety net, not a fix.'],
  ],
  'HTTP and REST refresher': [
    ['Difference between PUT and PATCH?', 'PUT replaces the whole resource with the body sent. PATCH updates only the fields sent.'],
    ['What do 401 and 403 mean?', '401 Unauthorized: no valid credentials were sent. 403 Forbidden: you are authenticated but not allowed to do this.'],
    ['What is idempotency?', 'Calling the same request many times has the same effect as calling it once. GET, PUT and DELETE are idempotent; POST usually is not.'],
  ],
  'API tests with request context': [
    ['How do you send an API request in Playwright?', 'Use the request fixture: const res = await request.post("/api/users", { data: {...} }). Then assert expect(res).toBeOK() and check res.json().'],
    ['How do you add an auth token to every API call?', 'Set extraHTTPHeaders: { Authorization: `Bearer ${token}` } in config use options, or create a request context with request.newContext({ extraHTTPHeaders }).'],
    ['What do you validate in an API test?', 'Status code, response time, headers (content type), body fields and types, error messages for invalid input, and side effects such as the record being created.'],
  ],
  'Validation and chaining': [
    ['What is schema validation and why do it?', 'Checking the response against a JSON schema (types, required fields). It catches contract breaks that a few field assertions would miss.'],
    ['What is API chaining?', 'Using a value from one response in the next request, e.g. create a booking, take its id, then GET, PUT and DELETE that id.'],
    ['How do you test negative API cases?', 'Send missing fields, wrong types, invalid auth and non-existent IDs, and assert the right 4xx status and error message.'],
  ],
  'Mixing API and UI': [
    ['Why set up data through the API in UI tests?', 'It is much faster and more reliable than clicking through setup screens, so UI tests only exercise the feature under test.'],
    ['How do you share login between API and UI?', 'Log in via API, then save cookies to storageState or add them to the browser context with context.addCookies.'],
    ['Where would you use API checks after a UI action?', 'After placing an order in the UI, call the orders API to confirm the backend stored the right amount and status.'],
  ],
  'Network interception and mocking': [
    ['How do you mock an API response?', 'page.route("**/api/products", r => r.fulfill({ json: mockData })). The page receives your data without calling the real server.'],
    ['Why mock network calls in UI tests?', 'To test error and edge states (500, empty list, slow response) that are hard to create on a real backend, and to isolate the UI from unstable services.'],
    ['How do you wait for a specific API call?', 'const resp = page.waitForResponse(r => r.url().includes("/api/cart") && r.ok()); await button.click(); await resp;'],
  ],
  'Visual, accessibility and mobile': [
    ['How does visual testing work in Playwright?', 'expect(page).toHaveScreenshot() compares against a stored baseline image with a tolerance. Update baselines with --update-snapshots when changes are intended.'],
    ['How do you reduce visual test flakiness?', 'Mask dynamic areas (dates, ads), disable animations, use fixed viewport and fonts, and run in the same OS image (Docker) as the baseline.'],
    ['How do you run accessibility checks?', 'Use @axe-core/playwright: new AxeBuilder({ page }).analyze(), then assert there are no violations, or none of a given severity.'],
    ['What is an aria snapshot?', 'A text picture of the page\'s roles, names and states. expect(locator).toMatchAriaSnapshot() checks that structure, so it catches a missing button or a wrong label without comparing pixels.'],
  ],
  'Parallel runs and sharding': [
    ['Workers vs sharding?', 'Workers run tests in parallel processes on one machine. Sharding splits the suite across machines (--shard=1/4), and reports are merged after.'],
    ['What breaks when tests run in parallel?', 'Shared state: the same user, the same records, order-dependent tests. Make every test independent with its own data.'],
    ['What does fullyParallel do?', 'Runs tests inside the same file in parallel, not just separate files. It needs tests that do not depend on each other.'],
    ['Two tests change the same account setting. How do you keep the rest of the suite parallel?', 'Give both tests the same lock, for example { lock: "user-settings" }. Tests that share a lock never run at the same time, and everything else still runs in parallel. Separate data per test is better when it is possible.'],
    ['How do you find tests that depend on each other?', 'Run the suite with --shuffle. If a test fails only in some orders, it depends on another test. Playwright prints the seed, so you can repeat the same order and debug it.'],
  ],
  'Playwright MCP and Playwright CLI': [
    ['What is MCP?', 'Model Context Protocol, an open standard that lets an AI model call external tools. The Playwright MCP server gives the AI tools to navigate, click and read the page.'],
    ['Playwright MCP or Playwright CLI: which would you use?', 'The CLI suits coding agents that also work on your repo, because short commands use fewer tokens than large tool schemas and page trees. MCP suits long exploring sessions where the agent needs to keep browser state and reason about the page.'],
    ['What are the risks of AI-generated tests?', 'Weak or missing assertions, brittle locators, tests that pass for the wrong reason, and leaked secrets in prompts. Always review AI output like a junior engineer\'s pull request.'],
  ],
  'Git and GitHub workflow': [
    ['Difference between git merge and git rebase?', 'Merge joins histories with a merge commit. Rebase replays your commits on top of another branch for a linear history. Do not rebase shared branches.'],
    ['How do you resolve a merge conflict?', 'Open the conflicted files, choose or combine the changes between the markers, run the tests, then git add and commit.'],
    ['What goes in .gitignore for a Playwright project?', 'node_modules, test-results, playwright-report, blob-report, .env and auth state files.'],
  ],
  'GitHub Actions pipeline': [
    ['What are the main parts of a GitHub Actions workflow?', 'on (triggers), jobs, runs-on (runner), and steps that use actions or run commands: checkout, setup-node, npm ci, install browsers, run tests, upload report.'],
    ['How do you keep the HTML report from a CI run?', 'Use actions/upload-artifact with if: always() so the report and traces are uploaded even when tests fail.'],
    ['How do you pass secrets to tests in CI?', 'Store them in repository secrets and map them to env variables in the job: env: PASSWORD: ${{ secrets.PASSWORD }}.'],
  ],
  'Docker for consistent runs': [
    ['Image vs container?', 'An image is a read-only template with the OS, browsers and dependencies. A container is a running instance of that image.'],
    ['Why run Playwright tests in Docker?', 'Same OS, browsers and fonts everywhere, so tests and visual baselines behave identically on laptops and CI.'],
    ['What goes in a Dockerfile for tests?', 'FROM the official mcr.microsoft.com/playwright image, WORKDIR, COPY package files, RUN npm ci, COPY the tests, and CMD npx playwright test.'],
  ],
  'Jenkins and reporting': [
    ['Freestyle job vs pipeline?', 'A freestyle job is configured in the UI. A pipeline is defined as code in a Jenkinsfile, versioned with the project and easier to review.'],
    ['How do you schedule a nightly run in Jenkins?', 'Add a cron trigger, e.g. triggers { cron("H 2 * * *") }, in the Jenkinsfile.'],
    ['What makes a test report useful?', 'Clear test names, steps, failure reason, screenshot, trace or video, environment and build info, and history to spot flaky tests (Allure gives most of this).'],
  ],
  'How LLMs work for testers': [
    ['What is a hallucination?', 'When an LLM produces confident but false output, such as a non-existent API or a wrong locator. You reduce it with good context and always verify.'],
    ['What makes a good prompt for test design?', 'Give the role, the feature and acceptance criteria, the format you want (table of cases), constraints, and examples. Ask for edge and negative cases explicitly.'],
    ['What is a context window?', 'The amount of text the model can consider at once. Large specs may need to be summarised or split so the important parts stay in context.'],
  ],
  'Playwright Test Agents: planner, generator, healer': [
    ['What are Playwright Test Agents?', 'Three agents that ship with Playwright. The planner explores the app and writes a Markdown test plan, the generator turns the plan into test files, and the healer runs failing tests and suggests repairs.'],
    ['What is a seed test?', 'A small test that sets up the environment, such as fixtures and login. The planner runs it to reach a ready page, and the generator copies its style.'],
    ['The healer made a failing test pass. Do you merge it?', 'Not before reading the change. Check whether the app changed on purpose or a real bug is now hidden. The healer can also skip a test when it believes the feature is broken, so review every skip.'],
  ],
  'Your own test agent and QA skill': [
    ['What is an AI agent made of?', 'A model, instructions (system prompt), tools it can call (like Playwright MCP or file access), and a loop that feeds tool results back until the task is done.'],
    ['What guardrails would you add to a test-writing agent?', 'Limit it to the test folder, require tests to run green before proposing them, forbid secrets in prompts, and keep a human review step.'],
    ['What is an agent skill?', 'A reusable package of instructions (and sometimes scripts) that teaches an agent how to do a specific task the same way every time, like "write a Playwright page object our way".'],
  ],
  'Testing AI features with evals': [
    ['How do you test a feature built on an LLM?', 'Use evals: a set of inputs with expected qualities, scored by rules or a rubric. Check accuracy, refusals, safety and consistency, not exact text.'],
    ['How do you run evals in CI?', 'Keep the cases in the repo, run them with a tool such as promptfoo in a GitHub Actions job, and fail the job below an agreed pass rate. Keep the CI set small, because every run costs time and model usage.'],
    ['One eval case fails once in five runs. Is it a bug?', 'Measure it over more runs and compare it with the agreed pass rate. A rare tone change may be acceptable. A rare data leak or wrong price is not.'],
  ],
  'Capstone build': [
    ['Walk me through your framework structure.', 'Explain folders (pages, fixtures, api, data, tests, utils), config per environment, how auth and data are created, and how CI runs and reports.'],
    ['How did you decide what to automate?', 'High-value, stable, repetitive flows first (login, checkout, critical APIs). Rare or visual-only checks stay manual or move to visual tests.'],
    ['What was the hardest bug or flaky test you fixed?', 'Use the STAR format: situation, task, the action (trace showed a race with an API call, added waitForResponse) and the result (zero flakes in 50 runs).'],
  ],
  'Capstone review': [
    ['How do you make a framework maintainable?', 'Clear naming, small page objects, fixtures for setup, no hard waits, a README, linting and code review on every change.'],
    ['How do you handle test code review comments?', 'Address each one, explain trade-offs where you disagree, and keep the change small. It is the same as production code review.'],
    ['What would you improve next?', 'Have a real answer: more API coverage, contract tests, faster CI with sharding, or better reporting. It shows you think about the framework as a product.'],
  ],
  'Interview preparation': [
    ['Tell me about yourself (SDET version).', 'Two minutes: background, what you automate and with which stack, one result with numbers (cut regression from 2 days to 40 minutes), and why this role.'],
    ['How would you test a login page?', 'Cover valid login, invalid credentials, empty fields, lockout, password masking, remember me, session timeout, SQL injection and XSS inputs, accessibility, and the login API.'],
    ['What is your test automation strategy for a new project?', 'Follow the test pyramid: most checks at unit and API level, fewer UI end-to-end tests for key journeys, all running in CI with clear ownership.'],
    ['Here is a test an AI wrote. What do you check first?', 'Whether it can fail. Break the feature or the expected value and confirm it goes red. Then check for missing assertions, weak locators, hard waits and hard-coded data.'],
  ],
  'Mock interviews and wrap-up': [
    ['Why should we hire you?', 'Tie your framework, CI and AI skills to their job description, give one concrete result, and show you can learn their stack quickly.'],
    ['Do you have questions for us?', 'Ask about their test pyramid, CI setup, who owns quality, flaky test handling, and what success looks like in the first 90 days.'],
    ['How do you keep your skills current?', 'Follow Playwright release notes, practise on GitHub projects, write about what you learn, and take part in QA communities.'],
  ],
};
