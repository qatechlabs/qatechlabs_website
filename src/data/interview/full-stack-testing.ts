/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  // Manual testing and Agile
  "Kick-off: what a full stack tester does": [
    ["What is a full stack tester?", "Someone who can test a product at every layer: the UI by hand and in code, the APIs, the database, performance and the CI pipeline, and who understands how those layers connect."],
    ["QA vs QC vs testing?", "QA is about the process that prevents defects. QC checks the product to find defects. Testing is the main QC activity: running the product and comparing actual with expected results."],
    ["Why do we test software?", "To find defects before users do, reduce business risk, check the product meets requirements, and give the team confidence to release."],
  ],
  "SDLC, Agile and types of testing": [
    ["What are the phases of STLC?", "Requirement analysis, test planning, test case design, test environment setup, test execution and test closure, each with entry and exit criteria."],
    ["What is the tester's role in Scrum?", "Join refinement to clarify acceptance criteria, test stories inside the sprint, automate regression, raise risks early and help define done."],
    ["Smoke vs sanity testing?", "Smoke is a broad, shallow check that a new build is stable enough to test. Sanity is a narrow check that a specific fix or change works."],
    ["Regression vs retesting?", "Retesting runs the failed case again to confirm a fix. Regression checks that the change did not break anything that worked before."],
  ],
  "Requirements and user stories": [
    ["What makes a good user story?", "It follows INVEST: independent, negotiable, valuable, estimable, small and testable, with clear acceptance criteria."],
    ["What do you do when a requirement is unclear?", "Note the exact gap, ask the product owner or BA with a concrete example, and record the answer in the story so the whole team shares it."],
    ["What is an RTM?", "A requirement traceability matrix maps each requirement to its test cases and defects, showing coverage and impact of changes."],
  ],
  "Test design: equivalence and boundaries": [
    ["Explain equivalence partitioning.", "Split inputs into groups the system should treat the same, then test one value from each valid and invalid group instead of every value."],
    ["Boundary values for an age field 18 to 60?", "Test 17, 18, 19 and 59, 60, 61. Defects cluster at the edges."],
    ["Why combine both techniques?", "Partitioning cuts the number of tests and boundaries catch off-by-one errors, so together you get high coverage with few cases."],
  ],
  "Test design: decision tables and state transitions": [
    ["When do you use a decision table?", "When the output depends on combinations of conditions, like discounts based on membership, cart value and coupon."],
    ["Give a state transition example.", "An ATM card: active, then blocked after three wrong PINs. Test valid transitions and invalid ones such as withdrawing from a blocked card."],
    ["What is exploratory testing?", "Simultaneous learning, test design and execution, guided by a time-boxed charter rather than scripted steps."],
  ],
  "Writing test scenarios and test cases": [
    ["Test scenario vs test case?", "A scenario is what to test, such as checking login. A test case is how: steps, data, preconditions and expected result."],
    ["What fields does a test case have?", "ID, title, preconditions, steps, test data, expected result, actual result, status and priority."],
    ["How would you test a login page?", "Valid login, wrong password, unknown user, empty fields, lockout after failures, password masking, remember me, session timeout, SQL injection and accessibility."],
  ],
  "Bug life cycle and defect reports": [
    ["Explain the bug life cycle.", "New, assigned, open, fixed, ready for retest, then verified and closed, or reopened. It can also be rejected, deferred or marked duplicate."],
    ["Severity vs priority with an example?", "Severity is impact, priority is urgency. A misspelt company name on the home page is low severity but high priority."],
    ["What makes a good bug report?", "A clear title, exact steps, expected vs actual result, environment, test data, and evidence such as screenshots, logs or a HAR file."],
  ],
  "Jira for testers": [
    ["How do you track testing in Jira?", "Test tasks or a test plugin linked to stories, bugs linked to the story they block, and a filter or dashboard for open defects."],
    ["What is JQL? Give an example.", "Jira Query Language. project = SHOP AND type = Bug AND status != Done ORDER BY priority DESC."],
    ["What do you do with a bug the developer says is not a bug?", "Recheck the requirement, show evidence, and if it is still unclear take it to the product owner instead of arguing."],
  ],
  "Test plan, estimation and reports": [
    ["What is in a test plan?", "Scope, out of scope, approach, environments, entry and exit criteria, schedule, roles, risks and deliverables."],
    ["How do you estimate testing effort?", "Break the work down, estimate each part from past data, add time for retesting and regression, and state the assumptions."],
    ["What goes in a test summary report?", "What was tested, pass and fail counts, open defects by severity, risks, and a clear go or no-go recommendation."],
  ],
  "Web testing and browser DevTools": [
    ["How do you use DevTools as a tester?", "Inspect elements, read console errors, check API calls and status codes in the Network tab, view cookies and storage, and emulate devices."],
    ["Cookie vs local storage vs session storage?", "Cookies are sent with every request and can expire. Local storage stays until cleared. Session storage clears when the tab closes."],
    ["How do you check a bug is frontend or backend?", "Look at the API response in the Network tab. If the API returns the wrong data it is backend; if the data is right but shown wrong it is frontend."],
  ],
  "Manual testing review and mock round": [
    ["Tell me about the project you tested.", "Describe the domain, your role, the modules you owned, the test types you ran, tools used, and one important bug you found and how."],
    ["How do you decide what to test with little time?", "Use risk-based testing: focus on critical business flows, recent changes and areas with past defects."],
    ["What is the difference between verification and validation?", "Verification asks are we building it right, through reviews. Validation asks are we building the right thing, by testing the product."],
  ],
  // SQL and database testing
  "Databases and SELECT basics": [
    ["Why does a tester need SQL?", "To verify saved data, create and clean test data, and find the root cause of bugs at the database level."],
    ["WHERE vs HAVING?", "WHERE filters rows before grouping. HAVING filters groups after GROUP BY and can use aggregates."],
    ["How do you find rows where email is missing?", "SELECT * FROM users WHERE email IS NULL; because = NULL never matches."],
  ],
  "Functions, GROUP BY and HAVING": [
    ["Total sales per city?", "SELECT city, SUM(amount) FROM orders GROUP BY city;"],
    ["COUNT(*) vs COUNT(column)?", "COUNT(*) counts all rows. COUNT(column) skips NULLs in that column."],
    ["Cities with more than 100 orders?", "SELECT city, COUNT(*) FROM orders GROUP BY city HAVING COUNT(*) > 100;"],
  ],
  "JOINs": [
    ["INNER vs LEFT JOIN?", "INNER returns only matching rows. LEFT returns every row from the left table, with NULLs where the right has no match."],
    ["Customers who never ordered?", "SELECT c.* FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;"],
    ["What is a self join?", "Joining a table to itself, such as employees to their managers in the same table."],
  ],
  "Subqueries and classic interview queries": [
    ["Second highest salary?", "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees); or DENSE_RANK() = 2."],
    ["Find duplicate emails.", "SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;"],
    ["RANK vs DENSE_RANK?", "Both give ties the same rank. RANK skips numbers after a tie (1, 1, 3); DENSE_RANK does not (1, 1, 2)."],
  ],
  "INSERT, UPDATE, DELETE and constraints": [
    ["DELETE vs TRUNCATE vs DROP?", "DELETE removes chosen rows and can be rolled back. TRUNCATE empties the table fast. DROP removes the table itself."],
    ["What is a transaction?", "A group of statements that succeed or fail together, following ACID: atomic, consistent, isolated, durable."],
    ["Primary key vs unique key?", "Both are unique. A table has one primary key and it cannot be NULL; it can have many unique keys, which may allow NULL."],
  ],
  "Database testing in practice": [
    ["What do you check in database testing?", "Data saved correctly after UI and API actions, constraints and defaults, data types, triggers and procedures, and data migration accuracy."],
    ["How do you test a data migration?", "Compare row counts, sample records and key totals between source and target, and check transformations and NULL handling."],
    ["Why use masked data in test environments?", "Real customer data in test systems is a privacy and legal risk. Masked data keeps the format and relationships without exposing real people."],
  ],
  // API testing with Postman
  "How the web and APIs work": [
    ["What is an API?", "A contract that lets one program talk to another, usually over HTTP with JSON requests and responses."],
    ["401 vs 403?", "401 means not authenticated, so no or bad credentials. 403 means authenticated but not allowed."],
    ["PUT vs PATCH?", "PUT replaces the whole resource. PATCH updates only the fields you send."],
  ],
  "Postman basics": [
    ["What is a Postman collection?", "A saved, organised group of requests with their scripts and variables that can be shared and run together."],
    ["Path param vs query param?", "Path params identify a resource, like /users/42. Query params filter or sort, like /users?city=Pune."],
    ["What status should a successful POST return?", "Usually 201 Created, often with the new resource or its location."],
  ],
  "Variables and environments": [
    ["Variable scopes in Postman, narrowest first?", "Local, data, environment, collection, global. The narrowest scope wins."],
    ["Why use environments?", "To run the same collection against QA, staging or production by switching base URLs and credentials, without editing requests."],
    ["How do you create random test data?", "Built-in dynamic variables like {{$randomEmail}}, or pre-request scripts that set variables."],
  ],
  "Authentication": [
    ["Authentication vs authorisation?", "Authentication proves who you are. Authorisation decides what you can do."],
    ["How does bearer token auth work?", "You log in to get a token, then send it in the Authorization: Bearer header on each request until it expires."],
    ["How do you avoid copying tokens by hand?", "Save the token from the login response into a variable with a test script and reference it in the auth tab."],
  ],
  "Tests, assertions and chaining": [
    ["How do you assert a status code in Postman?", "pm.test('status is 200', () => pm.response.to.have.status(200));"],
    ["What is API chaining?", "Using data from one response, such as a created ID, in the next request, so you can test full flows."],
    ["What else do you check besides status?", "Response body values, schema, headers, response time, and error messages for negative cases."],
  ],
  "Collection runner and Newman": [
    ["What is Newman?", "Postman's command-line runner, used to run collections in CI and produce reports."],
    ["How do you run data-driven API tests?", "Use a CSV or JSON data file in the collection runner or Newman and refer to columns as variables."],
    ["Why move from Postman to code later?", "Code gives version control, reuse, typed helpers, easier review and tight integration with UI tests and CI."],
  ],
  // JavaScript and TypeScript
  "Node.js, VS Code and your first script": [
    ["What is Node.js?", "A runtime that runs JavaScript outside the browser. Playwright and most JS test tools run on it."],
    ["What is npm?", "Node's package manager. It installs libraries listed in package.json and runs scripts."],
    ["Why use Git from day one?", "Every change is tracked, you can undo mistakes, and your GitHub history shows interviewers real work."],
  ],
  "Variables, types and operators": [
    ["let vs const vs var?", "const cannot be reassigned, let can, both are block-scoped. var is function-scoped and hoisted, so avoid it."],
    ["== vs ===?", "== converts types before comparing. === compares value and type, so always use ===."],
    ["null vs undefined?", "undefined means a value was never set. null is an intentional empty value."],
  ],
  "Conditions and loops": [
    ["for...of vs for...in?", "for...of loops over values of an iterable like an array. for...in loops over keys of an object."],
    ["What are truthy and falsy values?", "Falsy: false, 0, empty string, null, undefined, NaN. Everything else is truthy."],
    ["Write FizzBuzz logic.", "For 1 to n: if divisible by 15 print FizzBuzz, else by 3 print Fizz, else by 5 print Buzz, else the number."],
  ],
  "Functions and scope": [
    ["Arrow function vs regular function?", "Arrow functions are shorter and do not have their own this; regular functions do."],
    ["What is a closure?", "A function that remembers variables from where it was created, even after that outer function has finished."],
    ["What is hoisting?", "Declarations are moved to the top of their scope before running. Function declarations can be called before they appear; let and const cannot be used before their line."],
  ],
  "Arrays and array methods": [
    ["map vs forEach?", "map returns a new array of results. forEach just runs a function for each item and returns nothing."],
    ["How do you remove duplicates from an array?", "[...new Set(arr)]"],
    ["What does reduce do?", "Combines all items into one value, such as a total or a count object, using an accumulator."],
  ],
  "Objects, JSON and strings": [
    ["Shallow vs deep copy?", "Spread copies only the top level; nested objects are shared. structuredClone makes a deep copy."],
    ["JSON.parse vs JSON.stringify?", "parse turns a JSON string into an object. stringify turns an object into a JSON string."],
    ["Reverse a string.", "str.split('').reverse().join('')"],
  ],
  "Asynchronous JavaScript": [
    ["What is a promise?", "An object for a value that will be available later, in a pending, fulfilled or rejected state."],
    ["Why must you await Playwright calls?", "They talk to the browser asynchronously. Without await the test moves on before the action finishes, causing flaky or false-passing tests."],
    ["Promise.all vs Promise.allSettled?", "all fails fast on the first rejection. allSettled waits for all and reports each result."],
  ],
  "Modules, npm and packages": [
    ["dependencies vs devDependencies?", "dependencies are needed at runtime. devDependencies like Playwright and TypeScript are only for development and testing."],
    ["What is package-lock.json for?", "It locks exact versions so every machine and CI run installs the same packages."],
    ["Named vs default export?", "A module can have many named exports, imported with braces, and one default export, imported with any name."],
  ],
  "TypeScript setup and types": [
    ["Why TypeScript for test automation?", "Type errors show up in the editor before running, autocomplete is better and large frameworks stay maintainable."],
    ["any vs unknown?", "any switches off type checks. unknown forces you to check the type before using the value, so it is safer."],
    ["What is a union type?", "A value that can be one of several types, like 'qa' | 'staging' | 'prod'."],
  ],
  "Interfaces, enums and classes": [
    ["Interface vs type alias?", "Both describe shapes. Interfaces can be extended and merged; type aliases can also describe unions and primitives."],
    ["What are access modifiers?", "public, private and protected control where a class member can be used. Page Objects keep locators private or readonly."],
    ["Why are Page Objects classes?", "A class groups a page's locators and actions, can extend a BasePage, and is created once per test with the page object."],
    ["Where should a page object set its locators?", "Inside the constructor, for example this.submit = page.getByRole(\"button\", { name: \"Submit\" }). A field written as submit = this.page.getByRole(...) with a constructor(private page) shortcut can run before page is set. Since Playwright 1.65 follows the TypeScript default, that pattern can crash."],
  ],
  "Inheritance, generics and utility types": [
    ["What is a generic?", "A type parameter, like Array<T>, that lets one function or class work with many types safely."],
    ["What does Partial<T> do?", "Makes every property of T optional, handy for update payloads."],
    ["Abstract class vs interface?", "An abstract class can hold shared code and cannot be created directly. An interface only describes shape."],
  ],
  "Coding round practice": [
    ["Check if a string is a palindrome.", "Normalise case and remove non-letters, then compare it with its reverse."],
    ["Count each character in a string.", "Loop over characters and increment counts in an object or Map."],
    ["Find the largest number without Math.max.", "Start with the first item and loop, updating the max when a bigger value appears."],
  ],
  // Playwright UI automation
  "Playwright setup and first test": [
    ["Why Playwright over Selenium?", "Auto-waiting, built-in assertions, tracing, parallel runs, API testing and multiple browsers out of the box, with less flakiness."],
    ["What browsers does Playwright support?", "Chromium, Firefox and WebKit, plus branded Chrome and Edge, and mobile emulation."],
    ["What is in playwright.config.ts?", "testDir, timeouts, retries, workers, reporters, baseURL, trace and screenshot settings, and projects for browsers or environments."],
  ],
  "Locators": [
    ["Which locator do you prefer and why?", "getByRole first, because it matches how users and assistive tech see the page and survives markup changes."],
    ["Locator vs ElementHandle?", "A locator is lazy and re-finds the element on every action, so it handles re-renders. ElementHandle points to one node and goes stale."],
    ["How do you pick one item from many matches?", "Filter by text or a child locator, or use nth(), first() or last() when order is meaningful."],
  ],
  "Actions and auto-waiting": [
    ["What does auto-waiting check before a click?", "That the element is attached, visible, stable, enabled and receives events."],
    ["fill vs pressSequentially?", "fill sets the value at once. pressSequentially types key by key, for inputs that react to each keystroke."],
    ["Should you use waitForTimeout?", "Almost never. Fixed waits slow tests and still flake; rely on auto-waiting and assertions."],
  ],
  "Web-first assertions": [
    ["What is a web-first assertion?", "An expect on a locator that retries until the condition is met or the timeout expires, such as toBeVisible."],
    ["What are soft assertions?", "expect.soft records a failure but lets the test continue, so you see every problem in one run."],
    ["toHaveText vs toContainText?", "toHaveText matches the full text; toContainText matches a substring."],
  ],
  "Frames, dialogs and multiple tabs": [
    ["How do you work inside an iframe?", "page.frameLocator('iframe#pay').getByRole(...)"],
    ["How do you handle an alert?", "Register page.on('dialog', d => d.accept()) before the action that opens it."],
    ["How do you handle a new tab?", "Wait for the popup event while clicking: const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()])."],
  ],
  "Uploads, downloads, tables and calendars": [
    ["How do you upload a file?", "locator.setInputFiles('path/to/file'), even if the input is hidden."],
    ["How do you verify a download?", "Wait for the download event, save it with download.saveAs, then read and check the file."],
    ["How do you read a table cell for a given row?", "Filter rows by text, then get the cell: page.getByRole('row').filter({ hasText: 'Asha' }).getByRole('cell').nth(2)."],
  ],
  "Debugging and the trace viewer": [
    ["What is in a Playwright trace?", "Every action with DOM snapshots before and after, console logs, network calls, and source line, viewable step by step."],
    ["How do you debug a test locally?", "Run with --ui or --debug, use page.pause(), and step through in the Inspector."],
    ["How do you debug a failure that only happens in CI?", "Set trace to on-first-retry, download the trace artifact and replay it in the trace viewer."],
  ],
  "Hooks, grouping, tags and annotations": [
    ["beforeAll vs beforeEach?", "beforeAll runs once per worker for the group. beforeEach runs before every test."],
    ["How do you run only smoke tests?", "Tag them, like { tag: '@smoke' }, then run npx playwright test --grep @smoke."],
    ["test.fixme vs test.skip?", "fixme marks a known broken test to fix later; skip just skips it, often on a condition."],
  ],
  "Page Object Model": [
    ["What is the Page Object Model?", "A design where each page is a class holding its locators and actions, so tests read like user steps and changes are fixed in one place."],
    ["Should assertions go in page objects?", "Mostly in tests, so page objects stay reusable. Small checks like isLoaded can live in the page."],
    ["How do you handle a header used on every page?", "Make it a component class and compose it into the pages, or put it in a BasePage."],
  ],
  "Custom fixtures": [
    ["What is a fixture in Playwright?", "A setup and teardown unit that tests ask for by name, like page or request; you can add your own with test.extend."],
    ["Fixtures vs beforeEach hooks?", "Fixtures are only created when a test uses them, are reusable across files and can have worker scope."],
    ["What is a worker-scoped fixture?", "One created once per worker process and shared by its tests, such as a database connection."],
  ],
  "Configuration and environments": [
    ["How do you run against multiple environments?", "Read the environment from an env variable and set baseURL and credentials from matching .env files."],
    ["How do you keep secrets safe?", "Never commit them. Use .env locally, gitignored, and CI secrets in the pipeline."],
    ["What are projects in the config?", "Named configurations for browsers, devices or setups, such as a setup project that logs in before the others run."],
  ],
  "Test data and login once": [
    ["How do you avoid logging in for every test?", "Log in once in a setup project, save storageState to a file, and load it in the other projects."],
    ["How do you run data-driven tests?", "Loop over an array or JSON file and create a test per row with a unique title."],
    ["How do you keep tests independent?", "Each test creates its own data, ideally through the API, and does not rely on order or other tests."],
  ],
  // Advanced Playwright
  "Network interception and mocking": [
    ["Why mock network calls?", "To test error, empty and slow states reliably without depending on the backend."],
    ["How do you mock an API response?", "page.route('**/api/orders', r => r.fulfill({ status: 500, body: '...' }))"],
    ["How do you wait for an API call to finish?", "const res = page.waitForResponse('**/api/orders'); trigger the action; then await res and check it."],
  ],
  "Visual and accessibility testing": [
    ["How does visual testing work in Playwright?", "toHaveScreenshot compares with a stored baseline image and fails beyond a set pixel threshold."],
    ["How do you avoid flaky screenshots?", "Mask dynamic areas, disable animations, fix the viewport and fonts, and run in the same OS image, ideally Docker."],
    ["How do you test accessibility?", "Run axe-core with @axe-core/playwright in tests, plus manual keyboard and screen reader checks."],
    ["What is an aria snapshot?", "A text picture of the page's roles, names and states. expect(locator).toMatchAriaSnapshot() checks that structure, so it catches a missing button or a wrong label without comparing pixels."],
  ],
  "Parallel runs, retries and flaky tests": [
    ["How does Playwright run tests in parallel?", "Test files run in parallel worker processes; fullyParallel also runs tests within a file in parallel."],
    ["What is sharding?", "Splitting the suite across machines with --shard=1/4 and so on, then merging the reports."],
    ["How do you handle a flaky test?", "Find the cause with traces, fix waits, data or isolation, and do not hide it with retries alone."],
    ["Two tests change the same account setting. How do you keep the rest of the suite parallel?", "Give both tests the same lock, for example { lock: \"user-settings\" }. Tests that share a lock never run at the same time, and everything else still runs in parallel. Separate data per test is better when it is possible."],
    ["How do you find tests that depend on each other?", "Run the suite with --shuffle. If a test fails only in some orders, it depends on another test. Playwright prints the seed, so you can repeat the same order and debug it."],
  ],
  // API automation with Playwright
  "API tests with the request fixture": [
    ["How do you send a POST in Playwright?", "await request.post('/api/bookings', { data: { ... } }) then expect(res.status()).toBe(201)."],
    ["Why automate APIs in Playwright, not only Postman?", "One framework, one language, shared helpers and data, and API steps that speed up UI tests."],
    ["How do you set a token for all API calls?", "Create a request context with extraHTTPHeaders containing Authorization."],
  ],
  "Schema validation and typed responses": [
    ["Why validate schema?", "It catches missing fields, wrong types and contract changes that value checks miss."],
    ["How do you type an API response?", "Define an interface and cast the parsed JSON, or validate with a schema library that infers types."],
    ["Give negative API tests for a create endpoint.", "Missing required fields, wrong types, too-long values, duplicates, no token, wrong role, and expect clear 4xx errors."],
  ],
  "API chaining and test data": [
    ["How do you test an end-to-end API flow?", "Create, read and check, update and check, delete, then confirm a 404 on read."],
    ["What does idempotent mean?", "Calling it many times has the same effect as once. GET, PUT and DELETE should be idempotent; POST is not."],
    ["How do you clean up test data?", "Delete what the test created in an afterEach or fixture teardown, using the IDs you saved."],
  ],
  "API plus UI hybrid tests": [
    ["What is a hybrid test?", "One that uses the API for setup or checks and the UI only for the behaviour under test, making it faster and steadier."],
    ["How do you share login between API and UI?", "Log in through the API and save cookies or the token into storageState for the browser context."],
    ["When should you not use the API for setup?", "When the UI flow itself is what you are testing, such as the signup form."],
  ],
  "Database checks from code": [
    ["How do you query a database from Node?", "Use a driver like mysql2 or pg, open a connection or pool, and run parameterised queries."],
    ["Why use parameterised queries in tests too?", "They prevent SQL injection and handle quoting of values correctly."],
    ["Should every UI test check the database?", "No. Use DB checks for critical data such as orders and payments; too many make tests slow and tightly coupled."],
  ],
  "Framework review: UI + API + DB": [
    ["Explain your framework structure.", "Tests by feature, pages and components, API clients, DB helpers, fixtures, test data, config per environment, and CI files."],
    ["How do you make your framework maintainable?", "Page Objects, fixtures, typed helpers, no hard waits, clear naming, a README and code reviews."],
    ["What would you improve next?", "Name honest gaps such as more contract tests, better reporting or test data management, and how you would do them."],
  ],
  // Performance testing
  "Performance testing basics": [
    ["Load vs stress vs soak testing?", "Load checks expected traffic. Stress pushes beyond it to find the breaking point. Soak runs a long time to find leaks."],
    ["Why look at p95, not the average?", "Averages hide slow requests. p95 shows what the slowest 5% of users experience."],
    ["What is throughput?", "Requests handled per second."],
  ],
  "First k6 script": [
    ["What is a virtual user in k6?", "A simulated user running the default function in a loop."],
    ["Checks vs thresholds in k6?", "Checks verify each response but do not fail the run. Thresholds are pass or fail rules for the whole test, like p(95) < 500."],
    ["Why k6 over JMeter?", "Scripts are JavaScript in Git, it is light on resources and easy to run in CI. JMeter has a GUI and more protocols."],
  ],
  "Realistic load scenarios": [
    ["What are stages in k6?", "Steps that ramp virtual users up, hold and ramp down, to shape the load over time."],
    ["What is think time and why add it?", "A pause between user actions, so the load looks like real users and not a flood."],
    ["What is correlation?", "Capturing dynamic values such as tokens or IDs from one response and using them in the next request."],
  ],
  "Analysing results and finding bottlenecks": [
    ["Response times grow as users grow. What do you check?", "Server CPU and memory, database slow queries and connections, thread pools, and external calls."],
    ["How do you report performance results?", "Goals vs actual, p95 and error rate per endpoint, graphs, bottlenecks found and recommendations."],
    ["How do you run performance tests in CI?", "Run a short smoke load test with thresholds on each build and full tests on a schedule."],
  ],
  // CI/CD
  "Git and GitHub for testers": [
    ["merge vs rebase?", "Merge joins histories with a merge commit. Rebase replays your commits on top for a straight history; do not rebase shared branches."],
    ["How do you resolve a merge conflict?", "Open the conflicted file, keep the right changes, remove the markers, test, then commit."],
    ["git fetch vs git pull?", "fetch downloads changes without touching your files. pull fetches and merges."],
  ],
  "GitHub Actions pipeline": [
    ["What triggers a workflow?", "Events in the on: section, such as push, pull_request, a schedule or a manual run."],
    ["How do you keep test reports from CI?", "Upload them with actions/upload-artifact, including the HTML report and traces."],
    ["How do you pass secrets to tests?", "Store them in repository secrets and map them to env variables in the workflow."],
    ["Which reporters have you used?", "HTML for local debugging, list or dot for the console, JUnit for CI tools and Allure for rich shared reports. You can list several in the reporter setting."],
  ],
  "Docker for test runs": [
    ["Image vs container?", "An image is a read-only template. A container is a running instance of it."],
    ["Why run Playwright tests in Docker?", "Same browsers, fonts and OS everywhere, so local and CI results match."],
    ["What does docker compose add?", "It starts several containers together, such as the app, a database and the tests, with one command."],
  ],
  "Jenkins, Allure and scheduled runs": [
    ["Freestyle job vs pipeline?", "A pipeline is defined as code in a Jenkinsfile, versioned in Git, with stages. Freestyle jobs are configured in the UI."],
    ["How do you schedule a nightly run?", "Add a cron trigger, such as triggers { cron('H 2 * * *') }."],
    ["What is a parameterised build?", "A job that takes inputs like environment or browser, so one pipeline serves many runs."],
    ["What should a good test report show?", "Pass and fail counts, failures with errors, screenshots and traces, duration and trends over runs."],
  ],
  // AI for testers
  "How LLMs work, for testers": [
    ["What is a hallucination?", "When a model gives a confident answer that is false or made up."],
    ["How do you get better test cases from an AI?", "Give context and the story, ask for a format, ask for edge and negative cases, then review every case."],
    ["Will AI replace testers?", "It speeds up writing and exploring, but people still decide what matters, judge risk and check AI output."],
  ],
  "Playwright MCP and Playwright CLI": [
    ["What is MCP?", "Model Context Protocol, a standard way to give AI agents tools, such as a browser through the Playwright MCP server."],
    ["Playwright MCP or Playwright CLI: which would you use?", "The CLI suits coding agents that also work on your repo, because short commands use fewer tokens than large tool schemas and page trees. MCP suits long exploring sessions where the agent needs to keep browser state and reason about the page."],
    ["What do you check in AI-generated tests?", "Correct locators, real assertions not just clicks, independence, no hard waits and coverage of negative cases."],
  ],
  "Playwright Test Agents: planner, generator, healer": [
    ["What are Playwright Test Agents?", "Three agents that ship with Playwright. The planner explores the app and writes a Markdown test plan, the generator turns the plan into test files, and the healer runs failing tests and suggests repairs."],
    ["What is a seed test?", "A small test that sets up the environment, such as fixtures and login. The planner runs it to reach a ready page, and the generator copies its style."],
    ["The healer made a failing test pass. Do you merge it?", "Not before reading the change. Check whether the app changed on purpose or a real bug is now hidden. The healer can also skip a test when it believes the feature is broken, so review every skip."],
  ],
  "Building your own test agent": [
    ["What is an AI agent?", "A model that can plan and call tools in a loop to finish a task, such as reading a ticket and writing a test."],
    ["What guardrails would you add?", "Limit tools and access, require human review before merge, log actions, and test the agent on known cases."],
    ["What is an agent skill?", "A reusable set of instructions and files that teaches an agent a task, such as writing tests in your framework's style."],
  ],
  "Testing AI features with evals": [
    ["How do you test a feature with non-deterministic output?", "Check properties rather than exact text, use eval sets with scoring, and run many samples."],
    ["What is an eval?", "A set of inputs with expected qualities and a scoring method, run on every change to measure AI quality."],
    ["One eval case fails once in five runs. Is it a bug?", "Measure it over more runs and compare it with the agreed pass rate. A rare tone change may be acceptable. A rare data leak or wrong price is not."],
  ],
  "Testing RAG apps and AI agents": [
    ["A document chatbot gives a wrong answer. Where do you look first?", "Check what it retrieved. If the right document is missing, the search step failed. If the right document is there and the answer is still wrong, the model used it badly. They are different bugs with different fixes."],
    ["How do you test an AI agent that calls tools?", "Record its trace and check that it chose the right tool, passed the right inputs and followed a sensible order. Then check the end result in the system itself, not only the final message."],
    ["What is prompt injection?", "Input that tricks a model into ignoring its rules, such as text in a document telling it to reveal data."],
    ["How do you run evals in CI?", "Keep the cases in the repo, run them with a tool such as promptfoo in a GitHub Actions job, and fail the job below an agreed pass rate. Keep the CI set small, because every run costs time and model usage."],
  ],
  // Capstone and interview prep
  "Capstone kick-off": [
    ["How do you write a test strategy for a new app?", "Understand the business and risks, choose test levels and types, decide what to automate, tools, environments, data and reporting."],
    ["What would you automate first?", "Stable, high-value, repetitive flows: smoke tests, critical paths and API regression."],
    ["What should not be automated?", "One-off checks, fast-changing UI, usability and exploratory testing."],
  ],
  "Capstone build and review": [
    ["How do you review a teammate's test code?", "Check readability, locators, assertions, independence, duplication and naming, and explain the why behind each comment."],
    ["What makes a good README for a framework?", "What it tests, how to install and run, folder structure, environments and how to add a test."],
    ["How do you measure automation coverage?", "Map tests to requirements or critical flows and report covered vs not covered, not only test counts."],
  ],
  "Capstone demo day": [
    ["Walk me through your capstone.", "App and risks, test strategy, framework structure, one UI, API and DB example, CI pipeline and what you learned."],
    ["What was the hardest bug or problem?", "Pick one real problem, explain how you found the cause and what you changed."],
    ["If you had two more weeks, what would you add?", "Give a short, prioritised list, such as contract tests, more performance scenarios or better test data."],
  ],
  "Coding round drill: strings and arrays": [
    ["Check if two strings are anagrams.", "Normalise both, sort the letters and compare, or compare character counts."],
    ["Find the first non-repeating character.", "Count characters in a Map, then return the first with count 1."],
    ["Move all zeros to the end of an array.", "Write non-zero values forward with a pointer, then fill the rest with zeros."],
  ],
  "Coding round drill: objects, maps and async": [
    ["Group an array of users by city.", "Use reduce to build an object keyed by city with arrays of users."],
    ["Map vs plain object?", "Map keeps insertion order, allows any key type and has size; objects suit fixed, string-keyed records."],
    ["What does this log: console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4)?", "1, 4, 3, 2. Sync code first, then microtasks (promises), then timers."],
  ],
  "SQL, API and Postman interview drill": [
    ["Highest-paid employee in each department?", "Use RANK() OVER (PARTITION BY dept ORDER BY salary DESC) and keep rank 1."],
    ["How would you test an API with no documentation?", "Watch real traffic in DevTools, try methods and fields, read error messages, ask the developers, and document as you go."],
    ["What status code for a duplicate create?", "409 Conflict, or 400 with a clear message, depending on the API's contract."],
  ],
  "Resume, LinkedIn and GitHub": [
    ["How do you explain a career gap or switch?", "Briefly and honestly, then point to what you built and learned in that time, such as this capstone."],
    ["What should a QA resume highlight?", "Tools, the types of testing you did, measurable results, and project links."],
    ["Why should we hire you?", "Link your full stack skills and capstone to the job's needs in three or four specific points."],
  ],
  "Technical interview round": [
    ["Explain your framework in two minutes.", "Language and tool, structure, how tests get data and login, how it runs in CI and reports, and one design choice you are proud of."],
    ["How do you handle dynamic elements?", "Use stable role, label or test-id locators, filter by text, and rely on auto-waiting instead of sleeps."],
    ["How do you decide between UI and API tests?", "Test business rules at the API level for speed, and keep UI tests for key user journeys."],
  ],
  "Scenario and managerial rounds": [
    ["How would you test a payment page?", "Valid and invalid cards, declines, timeouts, double clicks, refunds, currency and rounding, security, logs and the database record."],
    ["A release is tomorrow and you found a critical bug. What do you do?", "Report it at once with evidence and impact, suggest options such as fix, workaround or delay, and let the team decide with facts."],
    ["Tell me about a conflict with a developer.", "Use STAR: the situation, your task, what you did calmly with evidence, and the result and what you learned."],
  ],
  "Mock interviews and graduation": [
    ["Where do you see yourself in two years?", "Growing as an SDET, owning automation for a product and mentoring juniors, tied to the company's direction."],
    ["What is your notice period and expected salary?", "Be honest about notice, and give a researched range for the role and city rather than one number."],
    ["Do you have any questions for us?", "Ask about the team's test strategy, the automation stack, release cadence and what success looks like in six months."],
  ],
};
