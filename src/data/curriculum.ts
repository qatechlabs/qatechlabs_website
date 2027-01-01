/**
 * Day-by-day plans for every course. One "day" = one live session (90 minutes).
 * Each course lists its modules in the same order as `modules` in
 * src/content/courses/<id>.md, and the days inside a module add up to that
 * module's hours / 1.5. The course page and the syllabus PDF read from here.
 */
export interface Day { title: string; topics: string[]; practice: string }
export interface ModulePlan { module: string; days: Day[] }

const d = (title: string, topics: string[], practice: string): Day => ({ title, topics, practice });

export const curriculum: Record<string, ModulePlan[]> = {
  'playwright-typescript-automation': [
    { module: 'JavaScript and TypeScript for testers (4 weeks)', days: [
      d('Course kick-off and setup', ['How the 12 weeks run, projects and code reviews', 'Install Node.js 24, npm, VS Code, Git', 'Your first script with node'], 'Set up your machine and push a "hello tester" script to GitHub'),
      d('Variables and data types', ['let, const, var', 'string, number, boolean, null, undefined', 'Template literals and type checks'], 'Write a script that builds a test report line from variables'),
      d('Operators and conditions', ['Arithmetic, comparison, logical operators', 'if / else if / else, ternary', 'switch'], 'Classify HTTP status codes (2xx, 4xx, 5xx) with conditions'),
      d('Loops', ['for, while, do-while', 'for...of and for...in', 'break and continue'], 'Loop over test results and count pass / fail'),
      d('Functions', ['Function declarations and arrow functions', 'Parameters, defaults, return values', 'Scope and closures in plain words'], 'Write reusable helpers: formatDate, randomEmail'),
      d('Arrays', ['Creating and indexing arrays', 'push, pop, slice, splice', 'map, filter, find, reduce'], 'Filter failed tests and map them into a summary'),
      d('Objects and JSON', ['Object literals, nested objects', 'Destructuring and spread', 'JSON.parse and JSON.stringify'], 'Read a JSON test-data file and pick values'),
      d('Strings and dates for test data', ['String methods: split, includes, replace, trim', 'Regex basics for validation', 'Dates and unique test data'], 'Generate unique users with timestamped emails'),
      d('Asynchronous JavaScript', ['Why browsers and APIs are async', 'Callbacks and promises', 'Promise chaining'], 'Fetch data from a public API with promises'),
      d('async / await', ['async functions and await', 'Error handling with try / catch', 'Promise.all for parallel work'], 'Rewrite yesterday\'s script with async / await'),
      d('Modules and npm', ['import / export, ES modules', 'package.json and scripts', 'Installing and using packages'], 'Split helpers into modules and run them via npm scripts'),
      d('TypeScript basics', ['Why TypeScript for automation', 'tsconfig and compiling', 'Type annotations and inference'], 'Convert your JavaScript helpers to TypeScript'),
      d('Types, interfaces and enums', ['Union and literal types', 'Interfaces and type aliases', 'Enums and optional properties'], 'Model a User and an Order with interfaces'),
      d('Classes and OOP in TypeScript', ['Classes, constructors, access modifiers', 'Inheritance and abstract classes', 'Why Page Objects are classes, and why locators go in the constructor'], 'Build a BasePage and a LoginPage class (no browser yet)'),
      d('Generics and utility types', ['Generic functions and classes', 'Partial, Pick, Omit, Record', 'Typing API responses'], 'Write a typed apiResponse<T> helper'),
      d('TypeScript review and coding test', ['Recap of weeks 1 to 4', 'Common interview coding questions', 'Debugging in VS Code'], 'Timed coding test, then live code review'),
    ]},
    { module: 'Playwright fundamentals', days: [
      d('Playwright introduction and setup', ['Playwright vs Selenium vs Cypress', 'npm init playwright, project structure', 'playwright.config.ts walk-through'], 'Run the example test in 3 browsers'),
      d('Locators the right way', ['getByRole, getByLabel, getByText, getByTestId', 'CSS and XPath when needed', 'Filtering and chaining locators'], 'Locate every element on a login and signup page'),
      d('Actions', ['click, fill, press, check, selectOption', 'Hover, drag and drop, keyboard', 'Auto-waiting explained'], 'Automate a full signup form'),
      d('Assertions', ['Web-first assertions: toBeVisible, toHaveText, toHaveURL', 'Soft assertions', 'Custom timeouts'], 'Add meaningful assertions to the signup test'),
      d('Frames, dialogs and new tabs', ['iframes and frameLocator', 'Alerts, confirms, prompts', 'Popups and multiple pages'], 'Automate a payment iframe and a popup flow'),
      d('Uploads, downloads and tables', ['File upload and download', 'Reading and asserting web tables', 'Dates and calendars'], 'Download a report and assert its contents'),
      d('Debugging tools', ['Codegen and when not to rely on it', 'UI mode and the Inspector', 'Trace viewer, screenshots, videos'], 'Debug a failing test using only the trace'),
      d('Hooks, grouping and annotations', ['test.describe, beforeEach, afterEach', 'test.skip, test.only, test.fixme', 'Tags and grep'], 'Organise 15 tests into tagged suites'),
    ]},
    { module: 'Framework from absolute scratch', days: [
      d('Page Object Model', ['Designing page classes with locators set in the constructor', 'BasePage and reusable components', 'What belongs in a page vs a test'], 'Create page objects for login, products and cart'),
      d('Custom fixtures', ['test.extend and fixture scopes', 'Injecting page objects into tests', 'Worker vs test fixtures'], 'Replace setup code with fixtures'),
      d('Config, environments and secrets', ['Projects and environments in config', '.env files and secrets', 'Base URL per environment'], 'Run the same suite against QA and staging'),
      d('Test data and authentication', ['Data factories and JSON data', 'Login once with storageState', 'Retries and flaky test hygiene'], 'Add data-driven tests and a global login'),
    ]},
    { module: 'REST API testing with Playwright', days: [
      d('HTTP and REST refresher', ['Methods, status codes, headers', 'Reading Swagger / OpenAPI docs', 'Postman vs code for API tests'], 'Explore the course app API in Postman'),
      d('API tests with request context', ['GET, POST, PUT, PATCH, DELETE', 'Headers, query params, auth tokens', 'Asserting status and body'], 'Automate CRUD tests for the bookings API'),
      d('Validation and chaining', ['JSON schema validation', 'Chaining create, read, update, delete', 'Typing responses with interfaces'], 'Build an end-to-end API flow with schema checks'),
      d('Mixing API and UI', ['Create data through APIs, verify in UI', 'API login for fast UI tests', 'API helpers in the framework'], 'Cut a UI test from 40s to 8s using API setup'),
    ]},
    { module: 'Advanced Playwright, MCP and CLI', days: [
      d('Network interception and mocking', ['page.route and fulfilling responses', 'Testing error states', 'Waiting for requests and responses'], 'Mock a slow and a failing API and test the UI'),
      d('Visual, accessibility and mobile', ['Screenshot comparisons', 'Accessibility checks with axe, and aria snapshots', 'Mobile emulation in brief'], 'Add visual, a11y and aria snapshot checks to 3 pages'),
      d('Parallel runs and sharding', ['Workers, fullyParallel and sharding', 'Test locks for shared resources', 'Flaky tests: shuffled order and retry rules by error'], 'Run the suite 4x faster with workers, then shuffle it to find hidden dependencies'),
      d('Playwright MCP and Playwright CLI', ['What MCP is and why it matters', 'Playwright CLI for coding agents, and when to use which', 'Generating and reviewing tests with both'], 'Explore one page with MCP and with the CLI, draft tests, then fix them'),
    ]},
    { module: 'CI/CD: GitHub Actions, Jenkins and Docker', days: [
      d('Git and GitHub workflow', ['Branches, commits, pull requests', 'Code review on GitHub', 'Keeping secrets out of Git'], 'Open a pull request with your framework'),
      d('GitHub Actions pipeline', ['Workflow YAML basics', 'Running Playwright on every push', 'Artifacts: HTML report, traces, videos'], 'Make your repo run tests on every push'),
      d('Docker for consistent runs', ['Images, containers, Dockerfile', 'Official Playwright Docker image', 'Running tests in a container'], 'Run the suite in Docker locally and in CI'),
      d('Jenkins and reporting', ['Jenkins job and pipeline', 'Scheduled and parameterised runs', 'Allure reports and notifications'], 'Set up a nightly Jenkins run with Allure'),
    ]},
    { module: 'AI for testers: agents, skills and evals', days: [
      d('How LLMs work for testers', ['Tokens, context, hallucinations', 'Prompting for test design and data', 'Where AI helps and where it hurts'], 'Generate test scenarios from a user story and review them'),
      d('Playwright Test Agents: planner, generator, healer', ['Planner: from a live app to a test plan', 'Generator: from the plan to test files', 'Healer: what it may fix and what it can hide'], 'Plan, generate and heal tests for one flow. Homework: build the bookings app from our starter with a coding agent'),
      d('Your own test agent and QA skill', ['Agents, tools and MCP servers', 'A ticket-to-test agent with guardrails and review', 'One reusable QA skill for your framework'], 'Build an agent that writes a Playwright test from a ticket, using your own skill'),
      d('Testing AI features with evals', ['Why exact-match assertions fail on AI output', 'Golden examples, rubrics and pass rates', 'Running evals in GitHub Actions'], 'Write a 10-case eval set for an AI feature and run it in your pipeline'),
    ]},
    { module: 'Capstone and interview prep', days: [
      d('Capstone build', ['Scope the final project', 'UI + API suites for your AI-built app', 'Pipeline in CI, with an eval set for one AI feature'], 'Complete the capstone feature set'),
      d('Capstone review', ['Code review of each framework', 'Refactoring and README', 'Presenting your framework'], 'Fix review comments and polish the repo'),
      d('Interview preparation', ['Playwright, TypeScript and API questions', 'Find the faults in an AI-written test', 'Explaining your framework in 5 minutes, resume and LinkedIn review'], 'Record a 5-minute framework walkthrough'),
      d('Mock interviews and wrap-up', ['Live mock interview with feedback', 'Job search plan for the next 30 days', 'Alumni community and next steps'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'selenium-java-automation': [
    { module: 'Core Java for testers', days: [
      d('Setup and first Java program', ['JDK, Eclipse / IntelliJ setup', 'Structure of a Java program', 'Compiling and running'], 'Print a test report line from Java'),
      d('Data types, operators and control flow', ['Primitive types, variables, type casting', 'Operators', 'if-else, switch, for, while, break, continue'], 'Classify status codes and calculate pass percentage'),
      d('Strings and arrays', ['String methods and immutability', 'StringBuilder', 'One and two dimensional arrays'], 'Reverse strings and find duplicates'),
      d('Collections', ['ArrayList and its methods', 'HashMap and HashSet', 'Iterating collections'], 'Store test data in a HashMap and look it up'),
      d('Classes and objects', ['Classes, objects, constructors', 'Methods and this keyword', 'static vs instance'], 'Model a User and a TestCase class'),
      d('Inheritance and polymorphism', ['extends and super', 'Method overloading and overriding', 'Access modifiers'], 'Build a BasePage and child pages (no browser)'),
      d('Abstraction and interfaces', ['Abstract classes', 'Interfaces and why WebDriver is one', 'Encapsulation'], 'Design a Browser interface with two implementations'),
      d('Exceptions and file handling', ['try / catch / finally, throws', 'Checked vs unchecked', 'Reading properties and text files'], 'Read config values from a properties file'),
    ]},
    { module: 'Selenium WebDriver basics', days: [
      d('Selenium architecture and setup', ['Selenium components, WebDriver protocol', 'Maven project with Selenium', 'Launching Chrome, Edge, Firefox'], 'Open a site and print its title'),
      d('Browser commands and locators', ['get, navigate, close, quit', 'id, name, className, linkText', 'CSS selectors'], 'Locate elements on a login page'),
      d('XPath in depth', ['Absolute vs relative XPath', 'contains, text(), starts-with', 'XPath axes'], 'Write robust XPaths for a dynamic table'),
      d('WebElements and form controls', ['Text boxes, buttons, links', 'Dropdowns with Select', 'Checkboxes and radio buttons'], 'Automate a registration form end to end'),
      d('WebElement methods', ['getText, getAttribute, isDisplayed', 'findElements and lists', 'Verifying page state'], 'Validate all links and labels on a page'),
    ]},
    { module: 'Advanced WebDriver', days: [
      d('Waits', ['Implicit, explicit and fluent waits', 'ExpectedConditions', 'Why Thread.sleep is a trap'], 'Fix a flaky test using explicit waits'),
      d('Alerts, frames and windows', ['Alert handling', 'Switching frames', 'Multiple windows and tabs'], 'Automate a flow that opens a new window'),
      d('Actions class', ['Mouse hover, right click, double click', 'Drag and drop', 'Keyboard actions'], 'Automate a menu and a drag-and-drop page'),
      d('JavaScriptExecutor and screenshots', ['Scrolling and clicking with JS', 'Full page and element screenshots', 'File upload and download'], 'Upload a file and capture evidence'),
      d('Web tables and calendars', ['Static and dynamic web tables', 'Pagination', 'Date pickers'], 'Pick a date and validate a table row'),
      d('Dynamic elements and synchronisation', ['Stale element and other common exceptions', 'Handling AJAX content', 'Debugging failures'], 'Stabilise 5 intentionally flaky tests'),
    ]},
    { module: 'TestNG', days: [
      d('TestNG basics', ['Annotations and execution order', 'Hard and soft assertions', 'testng.xml'], 'Convert scripts into TestNG tests'),
      d('Grouping and data', ['Groups, priorities, dependencies', 'Parameters and DataProvider', 'Data-driven login tests'], 'Run login with 10 data sets'),
      d('Parallel runs and listeners', ['Parallel execution', 'ITestListener and screenshots on failure', 'Retry analyzer'], 'Run the suite in parallel with failure screenshots'),
      d('TestNG practice day', ['Recap and real-world suite design', 'Common TestNG interview questions', 'Q&A'], 'Build a 20-test suite with groups'),
    ]},
    { module: 'Framework design with Page Object Model', days: [
      d('Page Object Model', ['POM design and Page Factory', 'BasePage and BaseTest', 'Driver management'], 'Create pages for login, search and cart'),
      d('Config and environments', ['config.properties and environments', 'Browser choice from config', 'Utilities package'], 'Run tests on a chosen browser from config'),
      d('Data-driven framework', ['Apache POI for Excel', 'JSON test data', 'DataProvider from Excel'], 'Drive checkout tests from an Excel sheet'),
      d('Logging and utilities', ['Log4j2 setup', 'Reusable wait and action helpers', 'Screenshot utility'], 'Add logs and helpers to the framework'),
      d('Framework review', ['Folder structure walk-through', 'Refactoring common smells', 'Code review'], 'Refactor your framework after review'),
      d('Framework practice', ['End-to-end flows across pages', 'Assertions strategy', 'Q&A'], 'Automate 3 business flows in the framework'),
    ]},
    { module: 'Maven and reporting', days: [
      d('Maven in depth', ['pom.xml, dependencies, plugins', 'Surefire and running suites', 'Profiles'], 'Run your suite from the command line with mvn test'),
      d('Extent Reports', ['Extent setup with listeners', 'Logs and screenshots in reports', 'Sharing reports'], 'Generate an Extent report for the suite'),
      d('Allure reports', ['Allure setup', 'Steps and attachments', 'Comparing reporting options'], 'Generate an Allure report'),
    ]},
    { module: 'Git, GitHub and Jenkins CI', days: [
      d('Git and GitHub', ['commit, branch, merge, pull request', 'Resolving conflicts', '.gitignore'], 'Push your framework to GitHub'),
      d('Jenkins setup and jobs', ['Installing Jenkins', 'Freestyle and Maven jobs', 'Pulling from GitHub'], 'Create a Jenkins job for the suite'),
      d('Pipelines, schedules and Grid', ['Parameterised and scheduled builds', 'Email reports', 'Selenium Grid and cross-browser runs'], 'Run nightly cross-browser builds'),
      d('CI practice and troubleshooting', ['Headless runs and CI failures', 'Reading console output', 'Q&A'], 'Fix a broken pipeline'),
    ]},
    { module: 'Capstone and interview prep', days: [
      d('Capstone: e-commerce automation', ['Search, cart, checkout flows', 'Data-driven and parallel runs', 'Reports in CI'], 'Complete the capstone suite'),
      d('Capstone review', ['Code review', 'README and repo polish', 'Presenting your framework'], 'Fix review comments'),
      d('Interview preparation', ['Selenium and Java questions', 'Explaining your framework', 'Resume and LinkedIn review'], 'Record a framework walkthrough'),
      d('Mock interview and wrap-up', ['Live mock interview with feedback', 'Job search plan', 'Next steps'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'manual-testing-foundations': [
    { module: 'Software testing fundamentals', days: [
      d('What testing is and why it matters', ['Software failures that made the news', 'Errors, defects and failures', 'What a tester actually does'], 'Find and describe 5 bugs on a live website'),
      d('Seven testing principles and QA vs QC', ['The seven principles with examples', 'Quality assurance vs quality control', 'Verification vs validation'], 'Map each principle to a real project situation'),
      d('Roles and careers in QA', ['QA team roles', 'Manual to automation to SDET path', 'Skills employers look for'], 'Write your own 12-month career plan'),
    ]},
    { module: 'SDLC and STLC', days: [
      d('Development models', ['Waterfall and V-model', 'Agile and iterative', 'Where QA fits in each'], 'Compare models for 3 project scenarios'),
      d('STLC phases', ['Requirement analysis to test closure', 'Entry and exit criteria', 'Deliverables in each phase'], 'Draft entry and exit criteria for a release'),
    ]},
    { module: 'Test levels and types', days: [
      d('Test levels', ['Unit, integration, system, acceptance', 'Who tests what', 'Alpha and beta testing'], 'Classify 20 test ideas by level'),
      d('Functional and non-functional testing', ['Smoke, sanity, regression, retesting', 'Performance, security, usability overview', 'Exploratory and ad hoc testing'], 'Run a 30-minute exploratory session with notes'),
      d('Compatibility and accessibility basics', ['Cross-browser and device testing', 'Accessibility checks anyone can do', 'Localisation basics'], 'Check a page on 3 browsers and with keyboard only'),
    ]},
    { module: 'Test design techniques', days: [
      d('Equivalence partitioning', ['Valid and invalid partitions', 'Applying it to forms', 'Reducing test count safely'], 'Design tests for an age and income form'),
      d('Boundary value analysis', ['2-value and 3-value boundaries', 'Combining with partitions', 'Common boundary bugs'], 'Design boundary tests for a discount rule'),
      d('Decision tables and state transitions', ['Decision tables for business rules', 'State transition diagrams', 'Login lockout example'], 'Build a decision table for a loan rule'),
      d('Scenario-based testing and error guessing', ['Use cases and user journeys', 'Error guessing and checklists', 'Choosing the right technique'], 'Write scenarios for an online order journey'),
    ]},
    { module: 'Test planning and documentation', days: [
      d('Test strategy and test plan', ['Strategy vs plan', 'Scope, risks, schedule, resources', 'Writing a plan from a real requirement'], 'Write a 1-page test plan for a feature'),
      d('Test scenarios and test cases', ['Scenario vs test case', 'Writing clear steps and expected results', 'Reviewing test cases'], 'Write 15 test cases for a signup feature'),
      d('Traceability and test data', ['Requirement traceability matrix', 'Test data preparation', 'Test execution and status reporting'], 'Build an RTM for the signup feature'),
    ]},
    { module: 'Defect management', days: [
      d('Bug life cycle and severity vs priority', ['Bug states and workflow', 'Severity vs priority with examples', 'Duplicate and invalid bugs'], 'Rate severity and priority for 10 bugs'),
      d('Writing bug reports developers act on', ['Title, steps, expected vs actual', 'Screenshots, videos, logs', 'Reproducibility'], 'Report 5 real bugs with evidence'),
      d('Jira for testers', ['Projects, issues, workflows', 'Filters and dashboards', 'Triage meetings'], 'Log and track bugs in a Jira board'),
    ]},
    { module: 'Agile and Scrum for testers', days: [
      d('Scrum roles and ceremonies', ['Product owner, Scrum master, team', 'Planning, stand-up, review, retro', 'User stories and acceptance criteria'], 'Write acceptance criteria for 3 stories'),
      d('Testing inside a sprint', ['Story points and estimation', 'Definition of done', 'Shift-left testing'], 'Join a simulated sprint planning'),
    ]},
    { module: 'Tools beyond the UI', days: [
      d('Chrome DevTools for testers', ['Console errors', 'Network tab and API calls', 'Application tab: cookies and storage'], 'Find a bug using only DevTools'),
      d('SQL and mobile basics', ['SELECT, WHERE, JOIN to verify data', 'Mobile and responsive testing', 'Cross-browser tools'], 'Verify an order in the database with SQL'),
    ]},
    { module: 'Live project and interview prep', days: [
      d('Live project: sprint testing', ['Testing a real web app over two sprints', 'Executing test cases and logging bugs', 'Test summary report'], 'Deliver a test summary report'),
      d('Interview preparation and mock', ['QA resume walk-through', 'Most-asked manual testing questions', 'Mock interview with feedback'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'cucumber-bdd': [
    { module: 'BDD fundamentals', days: [
      d('What BDD is and is not', ['BDD vs TDD vs plain automation', 'Living documentation', 'Where Cucumber fits'], 'Rewrite 3 test cases as behaviours'),
      d('Three amigos and example mapping', ['Business, dev and QA conversations', 'Rules, examples and questions', 'From examples to scenarios'], 'Run an example-mapping session on a feature'),
      d('BDD in real teams', ['When BDD helps and when it does not', 'Anti-patterns', 'Tooling overview'], 'Review real feature files and spot problems'),
    ]},
    { module: 'Gherkin', days: [
      d('Gherkin syntax', ['Feature, Scenario, Given / When / Then', 'And / But', 'Background'], 'Write feature files for login and search'),
      d('Scenario Outline and data', ['Scenario Outline and Examples', 'Data tables and doc strings', 'Tags'], 'Convert repeated scenarios into an outline'),
      d('Writing good scenarios', ['Declarative vs imperative', 'One behaviour per scenario', 'Reviewing feature files'], 'Rewrite poor scenarios into good ones'),
    ]},
    { module: 'Cucumber with Java and Selenium', days: [
      d('Project setup', ['Maven with Cucumber, Selenium, TestNG / JUnit', 'Folder structure', 'First feature run'], 'Run your first feature file'),
      d('Step definitions', ['Cucumber expressions and regex', 'Parameters and data tables in steps', 'Undefined and ambiguous steps'], 'Implement steps for login'),
      d('Runner and tags', ['Runner class and CucumberOptions', 'Tags and selective runs', 'Dry run and glue'], 'Run smoke and regression by tags'),
      d('Hooks', ['Before, After, BeforeStep, AfterStep', 'Ordering hooks', 'Screenshots in hooks'], 'Add browser setup and teardown hooks'),
      d('Practice day', ['End-to-end checkout in BDD', 'Debugging failures', 'Q&A'], 'Automate a checkout feature'),
    ]},
    { module: 'Framework design', days: [
      d('Page Objects with Cucumber', ['POM inside step definitions', 'Keeping steps thin', 'Reusable step libraries'], 'Refactor steps to use page objects'),
      d('Sharing state with PicoContainer', ['Dependency injection basics', 'Test context class', 'Avoiding static state'], 'Share data between step classes'),
      d('Driver factory, config and environments', ['Driver factory and thread safety', 'Config per environment', 'Browser selection'], 'Run the suite on two environments'),
      d('Framework review', ['Structure walk-through', 'Code review', 'Refactoring'], 'Fix review comments'),
      d('Framework practice', ['Covering 3 business features', 'Tag strategy', 'Q&A'], 'Add 3 new features to the framework'),
    ]},
    { module: 'Data and API with BDD', days: [
      d('Data-driven scenarios', ['Excel and JSON data in steps', 'Scenario Outline vs external data', 'Test data cleanup'], 'Drive a feature from a JSON file'),
      d('API scenarios with Rest Assured', ['API steps in Gherkin', 'Rest Assured inside Cucumber', 'Validations'], 'Write API scenarios for user creation'),
      d('Mixing UI and API steps', ['Create data via API, verify in UI', 'Faster setups', 'Q&A'], 'Build a hybrid UI + API scenario'),
    ]},
    { module: 'Execution and reporting', days: [
      d('Parallel execution', ['Parallel runs with TestNG', 'Thread-safe drivers', 'Re-running failed scenarios'], 'Run the suite in parallel'),
      d('Reports', ['Cucumber HTML, Extent and Allure', 'Screenshots on failure', 'Sharing reports'], 'Publish an Allure report'),
      d('Jenkins pipeline', ['Jenkins job for Cucumber', 'Parameters and tags in CI', 'Scheduled runs'], 'Run your BDD suite in Jenkins nightly'),
    ]},
    { module: 'Capstone and interview prep', days: [
      d('Capstone build and walkthrough', ['BDD project on a real app', 'Framework walkthrough', 'Code review'], 'Complete and present the capstone'),
      d('Interview prep and mock', ['Cucumber and BDD questions', 'Explaining your framework', 'Mock interview with feedback'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'rest-api-automation-java': [
    { module: 'Setup and Java refresher', days: [
      d('HTTP and REST refresher', ['Methods, status codes, headers', 'REST principles', 'Reading Swagger docs'], 'Explore a practice API in Postman'),
      d('Java essentials for API automation', ['Collections, Maps and POJOs', 'Exceptions', 'Maven basics'], 'Write POJOs for a user API'),
      d('Project setup', ['Maven with Rest Assured and TestNG', 'Folder structure', 'First API test'], 'Run your first GET test'),
    ]},
    { module: 'Rest Assured basics', days: [
      d('given / when / then', ['Rest Assured syntax', 'GET requests and response', 'Base URI and base path'], 'Automate GET tests for 3 endpoints'),
      d('POST, PUT, PATCH, DELETE', ['Sending bodies', 'Updating and deleting resources', 'Status code checks'], 'Automate a full CRUD cycle'),
      d('Params, headers and cookies', ['Path and query parameters', 'Headers and cookies', 'Form and multipart data'], 'Test filtering and file upload APIs'),
      d('Logging and debugging', ['Logging requests and responses', 'Logging only on failure', 'Debugging failures'], 'Debug 3 failing API tests'),
    ]},
    { module: 'Validations', days: [
      d('Status, headers and response time', ['Status and header assertions', 'Response time checks', 'Content type'], 'Add response checks to every test'),
      d('JSONPath and Hamcrest', ['JSONPath expressions', 'Hamcrest matchers', 'Nested and array data'], 'Validate a nested order response'),
      d('JSON schema validation', ['Writing a JSON schema', 'Schema validation in Rest Assured', 'Contract thinking'], 'Validate responses against a schema'),
      d('Extracting values', ['extract().path and response objects', 'Deserialising into POJOs', 'Reusing values'], 'Extract an ID and use it in the next call'),
    ]},
    { module: 'Payloads and serialization', days: [
      d('Payloads from String, Map and files', ['Different payload styles', 'When to use each', 'External JSON files'], 'Create users from a JSON file'),
      d('POJOs with Jackson', ['Serialization and deserialization', 'Annotations', 'Nested objects'], 'Model an order with nested POJOs'),
      d('Builder pattern for test data', ['Builders and random data', 'Faker libraries', 'Keeping data clean'], 'Generate 20 unique users with a builder'),
    ]},
    { module: 'Auth and chaining', days: [
      d('Authentication', ['Basic auth and API keys', 'Bearer tokens', 'OAuth 2.0 flow'], 'Automate a token-protected API'),
      d('Specifications and chaining', ['Request and response specifications', 'Chaining create, read, update, delete', 'Session and token reuse'], 'Build a chained order flow'),
      d('Practice day', ['End-to-end API scenarios', 'Negative tests', 'Q&A'], 'Write 10 negative tests'),
    ]},
    { module: 'Framework design', days: [
      d('Layered framework', ['Routes, endpoints, payloads, tests', 'Base classes', 'Config and environments'], 'Restructure tests into layers'),
      d('Data-driven tests', ['TestNG DataProvider', 'Excel data with Apache POI', 'Environment-specific data'], 'Drive user tests from Excel'),
      d('Reports and logs', ['Extent reports', 'Request / response logs in reports', 'Log4j2'], 'Generate a report with request logs'),
      d('API + Selenium UI in one framework and Jenkins', ['Combining API and UI tests', 'Running in Jenkins', 'Scheduling'], 'Run the API suite in Jenkins'),
    ]},
    { module: 'Capstone and interview prep', days: [
      d('Capstone: user and order APIs', ['Complete API coverage', 'Data-driven and chained', 'Reports in CI'], 'Finish the capstone suite'),
      d('Framework walkthrough', ['Code review', 'Presenting your framework', 'README'], 'Fix review comments'),
      d('Interview prep and mock', ['API automation questions', 'Rest Assured scenarios asked in interviews', 'Mock interview with feedback'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'api-testing-postman': [
    { module: 'API and HTTP fundamentals', days: [
      d('How the web talks', ['Client-server architecture', 'What an API is', 'REST, SOAP and GraphQL overview'], 'Watch API calls in the browser network tab'),
      d('HTTP in depth', ['Methods and status codes', 'Headers', 'URL, path and query parameters'], 'Match 20 status codes to real situations'),
      d('JSON and XML', ['JSON structure and data types', 'Reading nested JSON', 'XML basics'], 'Read and extract values from a large JSON'),
    ]},
    { module: 'Postman essentials', days: [
      d('Workspaces and collections', ['Installing Postman', 'Workspaces, collections, folders', 'First GET request'], 'Build a collection for a public API'),
      d('All request types', ['GET, POST, PUT, PATCH, DELETE', 'Body types and headers', 'Reading responses'], 'Run a complete CRUD cycle'),
      d('API docs and Swagger', ['Reading API documentation', 'Swagger / OpenAPI', 'Importing into Postman'], 'Import a Swagger spec and test 5 endpoints'),
    ]},
    { module: 'Variables and environments', days: [
      d('Variables and environments', ['Global, collection, environment, local', 'Dev, QA and prod environments', 'Dynamic and random data'], 'Switch the collection between two environments'),
      d('Practice day', ['Parameterising the collection', 'Common mistakes', 'Q&A'], 'Make the whole collection environment-driven'),
    ]},
    { module: 'Authentication', days: [
      d('Auth types', ['Basic auth and API keys', 'Bearer tokens and JWT', 'Cookies and sessions'], 'Test a token-protected API'),
      d('OAuth 2.0', ['OAuth 2.0 flow walk-through', 'Getting and refreshing tokens', 'Auth at collection level'], 'Set up OAuth 2.0 in Postman'),
    ]},
    { module: 'Scripts and assertions', days: [
      d('Test scripts', ['pm.test and pm.expect', 'Status, header and body checks', 'Response time'], 'Add assertions to every request'),
      d('Pre-request scripts and chaining', ['Pre-request scripts', 'Saving values to variables', 'Chaining requests'], 'Chain create, read, update, delete'),
      d('Schema validation', ['JSON schema in Postman', 'Negative tests', 'Debugging with the console'], 'Validate responses against a schema'),
    ]},
    { module: 'Runs, Newman and reporting', days: [
      d('Runner and Newman', ['Collection runner', 'Data-driven runs with CSV / JSON', 'Newman CLI and HTML reports'], 'Run the collection with Newman and a data file'),
      d('Mocks, monitors and interview prep', ['Mock servers and monitors', 'Writing API bug reports', 'API testing interview questions'], 'Report 3 API bugs and answer mock questions'),
    ]},
    { module: 'Mini project', days: [
      d('Mini project and presentation', ['Test a public API end to end', 'Present your collection', 'Feedback and next steps'], 'Present your collection and report'),
    ]},
  ],
  'ai-for-testers': [
    { module: 'LLMs and prompting for testers', days: [
      d('How LLMs work for testers', ['Tokens, context window, temperature', 'Why models hallucinate', 'Where AI helps testers and where it hurts'], 'Catch three hallucinations in AI answers about a real app'),
      d('Prompting for test cases, test data and SQL', ['User story to test cases, with edge and negative cases', 'Synthetic data and SQL', 'Privacy: never paste real customer data'], 'Generate and review test cases and a 50-row data set for a checkout story'),
    ]},
    { module: 'AI coding agents', days: [
      d('AI coding agents', ['Chatbot vs agent', 'The agent loop: plan, edit, run, review', 'Instructions files and project context'], 'Use an agent to add a feature to a small repo'),
      d('Build and review an app with an agent', ['Scoping a task for an agent, from our starter project', 'Reviewing AI code like a pull request', 'Deciding what to test first'], 'Add a booking feature with an agent and write a risk-based test plan for it'),
    ]},
    { module: 'MCP, Playwright CLI and Test Agents', days: [
      d('MCP explained', ['What the Model Context Protocol is', 'MCP servers, tools and clients', 'Security: what you let an agent touch'], 'Connect two MCP servers and call their tools'),
      d('Playwright MCP and Playwright CLI', ['Exploring a page through its accessibility snapshot', 'Playwright CLI and its skills for coding agents', 'When to use MCP and when to use the CLI'], 'Map a signup page with MCP, then repeat it with the CLI and compare'),
      d('Playwright Test Agents: planner, generator, healer', ['Planner: from a live app to a test plan', 'Generator: from the plan to test files', 'Healer: what it may fix and what it can hide'], 'Plan, generate and heal tests for a booking flow'),
      d('AI drafts to reliable tests in your framework', ['Fixing weak locators and missing assertions', 'Page objects and fixtures in your own style', 'Making tests fail for the right reason'], 'Turn three AI drafts into reliable tests inside an existing framework'),
    ]},
    { module: 'Build your own QA agent and skills', days: [
      d('Build your own agent (1)', ['Model, instructions, tools and loop', 'A ticket-to-test agent', 'Feeding results back to the agent'], 'Build an agent that writes a test from a ticket'),
      d('Build your own agent (2)', ['Guardrails: scope, secrets, approvals', 'Human review step', 'Logging and cost control'], 'Add guardrails and a review step to your agent'),
      d('Agent skills for QA', ['What a skill is', 'Writing a page-object skill and a bug-report skill', 'Sharing skills with a team'], 'Write two QA skills and use them'),
    ]},
    { module: 'Testing AI products: evals, RAG and agents', days: [
      d('Evals: golden datasets, rubrics and AI as judge', ['Why exact-match assertions fail on LLM output', 'Golden datasets, rubrics and pass rates in promptfoo', 'LLM-as-judge and its limits'], 'Build a 20-case eval set for a support chatbot'),
      d('Testing RAG apps', ['How a RAG app finds documents and answers from them', 'Retrieval checks: did it find the right document?', 'Faithfulness checks: does the answer stick to the document?'], 'Find the cause of five wrong answers in a document chatbot, then repeat the checks in the ready-made Python lab (DeepEval and pytest)'),
      d('Testing AI agents', ['Right tool, right inputs, right order', 'Reading an agent\'s trace step by step', 'Goal success, step limits and cost'], 'Write checks for a booking agent\'s tool calls and catch a wrong one'),
      d('AI safety testing and evals in CI', ['Prompt injection: direct, and hidden in documents', 'Data leaks, PII and refusals', 'Running evals and safety checks in GitHub Actions'], 'Run a prompt-injection test pack and fail the build when the chatbot gives in'),
    ]},
    { module: 'Capstone and mock interview', days: [
      d('Capstone and mock interview', ['Present your agent, skills and eval suite', 'Peer review', 'Mock interview on AI in testing'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'sql-database-testing': [
    { module: 'SQL foundations', days: [
      d('Databases for testers', ['Tables, rows, columns, keys', 'Installing MySQL and DBeaver', 'Tour of the shop database'], 'Explore the schema and draw its tables'),
      d('SELECT, WHERE, ORDER BY', ['Selecting columns', 'Filtering with AND, OR, IN, BETWEEN, LIKE', 'Sorting and LIMIT'], 'Answer 15 questions about orders with queries'),
      d('Functions and GROUP BY', ['COUNT, SUM, AVG, MIN, MAX', 'GROUP BY and HAVING', 'Dates and string functions'], 'Report sales per city and per month'),
    ]},
    { module: 'JOINs and interview queries', days: [
      d('JOINs (1)', ['INNER JOIN', 'LEFT and RIGHT JOIN', 'Joining three tables'], 'List every order with customer and product names'),
      d('JOINs (2) and subqueries', ['Self join', 'Subqueries in WHERE and FROM', 'EXISTS and NOT EXISTS'], 'Find customers who never ordered'),
      d('Classic interview queries', ['Second highest salary', 'Duplicates', 'Top N per group with window functions'], 'Solve 10 interview queries against the clock'),
    ]},
    { module: 'Changing data and schema', days: [
      d('INSERT, UPDATE, DELETE and transactions', ['Creating test data', 'Updating safely with WHERE', 'COMMIT and ROLLBACK'], 'Seed and clean test data inside a transaction'),
      d('Keys, constraints and normalisation', ['Primary, foreign and unique keys', 'NOT NULL, CHECK, DEFAULT', 'Normal forms in plain words'], 'Break each constraint on purpose and read the errors'),
      d('Indexes, views and stored procedures', ['How indexes speed reads', 'Reading EXPLAIN', 'Views and stored procedures'], 'Speed up a slow query with an index'),
    ]},
    { module: 'Database testing in practice', days: [
      d('Database testing in practice', ['Verifying UI and API actions in tables', 'Data integrity and migration checks', 'Writing DB test cases'], 'Verify an order placed in the UI, row by row'),
      d('SQL from automation code', ['JDBC in Java / mysql2 in Node', 'Running queries in tests', 'Keeping credentials safe'], 'Add a database assertion to an automated test'),
      d('Project and mock interview', ['Data-check suite for the shop app', 'Live SQL interview round', 'Feedback'], 'Live SQL round with feedback'),
    ]},
  ],

  'performance-testing-jmeter-k6': [
    { module: 'Performance testing fundamentals', days: [
      d('Performance testing basics', ['Load, stress, spike, soak, volume', 'When performance testing pays off', 'Performance test life cycle'], 'Pick the right test type for five scenarios'),
      d('Key metrics', ['Response time, throughput, concurrency', 'Percentiles vs averages', 'Error rate and saturation'], 'Read a results file and calculate p90 and p95'),
      d('Workload modelling', ['Using analytics to build a load model', 'Think time and pacing', 'Little\'s law in plain words'], 'Build a workload model for an online shop'),
    ]},
    { module: 'JMeter scripting', days: [
      d('JMeter setup and first test plan', ['Installing JMeter', 'Thread groups, samplers, listeners', 'Running a first test'], 'Load test a public API with 20 users'),
      d('Recording and scripting', ['HTTP(S) test script recorder', 'Cleaning recorded scripts', 'HTTP defaults and cookie manager'], 'Record and clean a login-to-checkout flow'),
      d('Correlation', ['Dynamic values: tokens, session IDs', 'Regular expression and JSON extractors', 'Debugging with View Results Tree'], 'Correlate a CSRF token and an order ID'),
      d('Parameterisation', ['CSV Data Set Config', 'User variables and functions', 'Unique data per virtual user'], 'Run the flow with 100 different users'),
      d('Assertions and timers', ['Response and duration assertions', 'Constant and random timers', 'Why think time matters'], 'Add assertions and realistic think time'),
      d('Controllers and logic', ['Transaction, If, Loop, Throughput controllers', 'Modular test plans', 'Include and module controllers'], 'Model a 70/20/10 browse, search, buy mix'),
    ]},
    { module: 'JMeter execution and reports', days: [
      d('Non-GUI runs and reports', ['Why not to load test in GUI mode', 'CLI flags and properties', 'HTML dashboard report'], 'Run from the command line and generate the dashboard'),
      d('Distributed load', ['Controller and agents', 'Cloud load generators', 'Network and data considerations'], 'Run a two-machine distributed test'),
      d('JMeter practice day', ['Full e-commerce load test', 'Ramp-up and steady state', 'Presenting results'], 'Deliver a load test report for the shop'),
    ]},
    { module: 'k6 and performance in CI', days: [
      d('k6 basics', ['Installing k6', 'Scripts in JavaScript', 'HTTP requests and checks'], 'Port the JMeter login flow to k6'),
      d('k6 scenarios and executors', ['Ramping VUs vs arrival rate', 'Open and closed models', 'Multiple scenarios in one test'], 'Model the same load two ways and compare'),
      d('k6 checks and thresholds', ['Checks vs thresholds', 'Thresholds on p95 and error rate', 'Custom metrics and tags'], 'Fail the test when p95 goes above 800 ms'),
      d('Performance in CI', ['k6 in GitHub Actions or Jenkins', 'Smoke load on every build', 'Storing and comparing results'], 'Add a performance gate to a pipeline'),
    ]},
    { module: 'Monitoring and analysis', days: [
      d('Server-side monitoring', ['CPU, memory, disk, threads', 'Database and connection pools', 'Grafana dashboards'], 'Correlate a slowdown with server metrics'),
      d('Analysing bottlenecks', ['Finding the slow tier', 'Reading response-time vs load graphs', 'Writing a performance bug report'], 'Write a bottleneck report developers can act on'),
      d('Front-end performance', ['Lighthouse', 'Core Web Vitals: LCP, INP, CLS', 'Network throttling'], 'Audit two pages and list fixes'),
    ]},
    { module: 'Capstone and mock interview', days: [
      d('Capstone and mock interview', ['Plan, run and present a load test', 'Peer review', 'Mock interview'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'appium-mobile-automation': [
    { module: 'Mobile testing and Appium setup', days: [
      d('Mobile testing landscape', ['Native, hybrid and mobile web apps', 'Android vs iOS', 'What makes mobile testing different'], 'Classify five popular apps and list their risks'),
      d('Appium architecture', ['Appium 2 server, clients and drivers', 'UiAutomator2 and XCUITest', 'W3C WebDriver protocol'], 'Draw the request flow from test to device'),
      d('Environment setup (1)', ['JDK, Android Studio and SDK', 'Node.js and Appium 2', 'ADB commands'], 'Install everything and list devices with adb'),
      d('Environment setup (2)', ['Creating emulators', 'Connecting a real device', 'Appium doctor and common errors'], 'Run on an emulator and on your phone'),
      d('Capabilities and first session', ['UiAutomator2Options', 'appPackage, appActivity, app path', 'Starting and ending sessions'], 'Launch the demo app from a Java test'),
      d('Appium Inspector', ['Inspecting elements', 'Attributes and hierarchy', 'Recording to find locators'], 'Map every element on the login screen'),
    ]},
    { module: 'Core mobile automation', days: [
      d('Mobile locators', ['Accessibility id and resource-id', 'UiAutomator selectors', 'When XPath is acceptable'], 'Write stable locators for 10 elements'),
      d('Basic actions', ['Tap, type, clear, read text', 'Hiding the keyboard', 'Checking element state'], 'Automate login and signup'),
      d('Waits and synchronisation', ['Explicit waits on mobile', 'Loaders and slow screens', 'Avoiding sleeps'], 'Stabilise a slow-loading list screen'),
      d('Gestures (1)', ['W3C actions', 'Swipe and scroll', 'Scroll to an element'], 'Scroll a long product list to a target item'),
      d('Gestures (2)', ['Long press and drag', 'Pinch and zoom', 'Reusable gesture helpers'], 'Build a gestures utility class'),
      d('Device features', ['Rotation and screen orientation', 'Notifications, network toggles', 'Permission pop-ups'], 'Handle a location permission pop-up'),
    ]},
    { module: 'Hybrid apps, mobile web and iOS', days: [
      d('Hybrid apps', ['NATIVE_APP and WEBVIEW contexts', 'Switching contexts', 'Chromedriver for webviews'], 'Automate a payment page inside a webview'),
      d('Mobile web', ['Chrome on Android', 'Responsive checks', 'Mobile web vs app tests'], 'Automate a mobile website flow'),
      d('App lifecycle', ['Install, uninstall, reset', 'Background and resume', 'Deep links'], 'Open a product screen via deep link'),
      d('iOS overview', ['XCUITest driver', 'Simulators and real devices', 'Signing and WebDriverAgent basics'], 'Run a test on the iOS simulator (demo)'),
    ]},
    { module: 'Mobile framework', days: [
      d('TestNG for mobile', ['Suites, groups, priorities', 'Listeners for screenshots', 'Parameters per device'], 'Convert scripts into a TestNG suite'),
      d('Page Object Model for mobile', ['Screen classes', '@AndroidFindBy and @iOSXCUITFindBy', 'Shared tests for both platforms'], 'Build screen objects for login and catalogue'),
      d('Driver factory and config', ['Capabilities per device in config', 'Starting the Appium server from code', 'ThreadLocal driver'], 'Switch devices from a config file'),
      d('Data-driven tests', ['Excel and JSON data', 'DataProvider', 'Test data cleanup'], 'Run login with 10 data sets'),
      d('Reports and screenshots', ['Extent or Allure', 'Screenshots and screen recordings on failure', 'Device logs in reports'], 'Attach screenshots and logs to failures'),
      d('Parallel runs', ['Multiple devices and ports', 'systemPort and udid', 'TestNG parallel config'], 'Run the suite on two devices at once'),
      d('Framework review', ['Folder structure walk-through', 'Code review', 'Refactoring'], 'Fix review comments on your framework'),
    ]},
    { module: 'Cloud, CI and stability', days: [
      d('Cloud device farms', ['BrowserStack and Sauce Labs', 'Uploading apps and choosing devices', 'Cost and when to use real devices'], 'Run the suite on three cloud devices'),
      d('CI with Jenkins', ['Jenkins pipeline for mobile', 'Emulators in CI', 'Publishing reports'], 'Run the mobile suite from Jenkins'),
      d('API + mobile', ['Creating data via API', 'Verifying backend after app actions', 'Faster setups'], 'Seed an order via API and verify it in the app'),
      d('Flaky mobile tests', ['Common causes: animations, timing, devices', 'Disabling animations', 'Retries vs fixes'], 'Fix five intentionally flaky tests'),
      d('Mobile non-functional checks', ['Network throttling and offline mode', 'Interruptions: calls, notifications', 'Battery and app size'], 'Test the app on a poor network'),
    ]},
    { module: 'Capstone and interview prep', days: [
      d('Capstone build (1)', ['Scope a shopping app suite', 'Login, catalogue, cart flows', 'Gestures and data'], 'Automate the core flows'),
      d('Capstone build (2)', ['Checkout and payments webview', 'Parallel runs and reports', 'CI run'], 'Finish the capstone suite'),
      d('Capstone review', ['Code review', 'README and repo polish', 'Presenting your framework'], 'Fix review comments'),
      d('Mock interview', ['Mobile automation questions', 'Explaining your framework', 'Mock interview with feedback'], 'Mock interview on interview.qatechlabs.com'),
    ]},
  ],

  'sdet-interview-bootcamp': [
    { module: 'Hiring process and coding rounds', days: [
      d('How SDET hiring works', ['Typical rounds in brief, and what each tests', 'Resume and LinkedIn review, with AI work you can prove', 'Your 2-minute introduction'], 'Rewrite your resume and record your introduction'),
      d('Coding round: strings and arrays', ['Reverse, palindrome, anagram', 'Frequency counting', 'Thinking aloud while coding'], 'Solve 6 problems out loud'),
      d('Coding round: collections and maps', ['HashMap and Set patterns', 'Grouping and sorting', 'Big-O in plain words'], 'Solve 6 map and set problems'),
      d('Coding round: problem solving and code reading', ['Two pointers and sliding window patterns', 'Read and fix faulty code, including an AI-written test', 'When you get stuck: what to say'], 'Solve 2 medium problems with hints and fix 2 faulty tests; harder problems are homework'),
    ]},
    { module: 'Language and tool rounds', days: [
      d('OOP and language deep dive', ['OOP pillars with framework examples', 'Java or TypeScript tricky questions', 'Exceptions and collections'], 'Rapid-fire 30 language questions'),
      d('Automation tool round', ['Selenium and Playwright deep questions', 'Playwright MCP, CLI and healer questions', 'Waits, flakiness and debugging scenarios'], 'Answer 25 tool questions on camera'),
      d('API round', ['REST, auth and status codes', 'Rest Assured / Postman questions', 'Live API test'], 'Test a live API in 20 minutes'),
    ]},
    { module: 'Design and strategy rounds', days: [
      d('Framework design round', ['Designing a framework from scratch', 'Folder structure, config, data, reporting, CI', 'Trade-offs to mention'], 'Whiteboard a framework for an e-commerce app'),
      d('Test design and strategy round', ['Test a feature live, then test a chatbot', 'Test pyramid and risk-based testing', 'Estimating test effort'], 'Test two features live, one of them a chatbot, and get feedback'),
      d('CI/CD, Git and SQL round', ['Pipelines and CI failures', 'Git scenarios', 'SQL questions'], 'Answer a mixed CI, Git and SQL round'),
    ]},
    { module: 'Behavioural round and mock interviews', days: [
      d('Behavioural and managerial round', ['STAR stories', 'Conflict, failure and achievement questions', 'Salary, notice period and offers'], 'Write and rehearse five STAR stories'),
      d('Full mock interview', ['Technical mock round', 'Managerial mock round', 'Written feedback and next steps'], 'Two mock rounds on interview.qatechlabs.com'),
    ]},
  ],

  'full-stack-testing': [
    { module: 'Manual testing and Agile', days: [
      d('Kick-off: what a full stack tester does', ['How the 20 weeks run: projects, reviews, interviews', 'QA vs QC vs testing, the SDET role today', 'Tour of the practice app we test all course'], 'Set up your tools and write down 10 things that could go wrong in the practice app'),
      d('SDLC, Agile and types of testing', ['SDLC, STLC and where testing fits in Scrum', 'Unit, integration, system, acceptance', 'Smoke, sanity, regression, retesting, functional vs non-functional'], 'Pick the right test type for 12 real scenarios'),
      d('Requirements and user stories', ['Reading BRDs and user stories', 'Acceptance criteria and Given / When / Then', 'Finding gaps and asking good questions'], 'Review three user stories and log your questions'),
      d('Test design: equivalence and boundaries', ['Equivalence partitioning', 'Boundary value analysis', 'Choosing the minimum set of tests'], 'Design tests for an age, amount and OTP field'),
      d('Test design: decision tables and state transitions', ['Decision tables for business rules', 'State transition testing', 'Error guessing and exploratory charters'], 'Build a decision table for a discount rule'),
      d('Writing test scenarios and test cases', ['Scenario vs test case', 'Good test case structure and preconditions', 'Positive, negative and edge cases'], 'Write 25 test cases for the checkout flow, then compare them with an AI draft and list what each one missed'),
      d('Bug life cycle and defect reports', ['Bug life cycle states', 'Severity vs priority', 'Writing a bug a developer can fix in one read'], 'Find and report 5 real bugs in the practice app'),
      d('Jira for testers', ['Projects, issues, boards and filters', 'Linking stories, tests and bugs', 'Dashboards for a test lead'], 'Run a mini sprint in Jira with stories, tests and bugs'),
      d('Test plan, estimation and reports', ['What goes in a test plan', 'Estimating test effort', 'Daily status and test summary reports'], 'Write a one-page test plan for the practice app'),
      d('Web testing and browser DevTools', ['Elements, Console and Network tabs', 'Cookies, local storage and sessions', 'Cross-browser and responsive checks'], 'Use DevTools to find the API behind every page'),
      d('Manual testing review and mock round', ['Recap of weeks 1 to 3', 'Top manual testing interview questions', 'Explaining a project you tested'], 'Timed test-design exercise and a short mock interview'),
    ]},
    { module: 'SQL and database testing', days: [
      d('Databases and SELECT basics', ['Tables, rows, keys and the shop schema', 'SELECT, WHERE, ORDER BY, LIMIT', 'LIKE, IN, BETWEEN, NULL'], 'Answer 15 questions about the shop data'),
      d('Functions, GROUP BY and HAVING', ['COUNT, SUM, AVG, MIN, MAX', 'GROUP BY and HAVING', 'Date and string functions'], 'Build a sales-per-city report in SQL'),
      d('JOINs', ['INNER, LEFT, RIGHT and FULL joins', 'Self joins', 'Joining three tables'], 'List orders with customer and product names'),
      d('Subqueries and classic interview queries', ['Subqueries, IN and EXISTS', 'Second highest salary, duplicates, top N per group', 'Window functions: ROW_NUMBER, RANK'], 'Solve 10 classic SQL interview questions live'),
      d('INSERT, UPDATE, DELETE and constraints', ['DML and transactions', 'Primary, foreign, unique and check constraints', 'Creating and cleaning test data safely'], 'Seed and clean up data for a test run'),
      d('Database testing in practice', ['Verifying UI and API actions in the DB', 'Data integrity and migration checks', 'Masked, safe test data'], 'Place an order in the UI and prove it in the DB'),
    ]},
    { module: 'API testing with Postman', days: [
      d('How the web and APIs work', ['Client, server, HTTP request and response', 'Methods, status codes and headers', 'REST, JSON and reading Swagger'], 'Read the practice app Swagger and list its endpoints'),
      d('Postman basics', ['Requests, params, headers and body', 'Collections and folders', 'GET, POST, PUT, PATCH, DELETE'], 'Build a CRUD collection for the bookings API'),
      d('Variables and environments', ['Global, collection and environment variables', 'Switching QA and staging', 'Dynamic data with Postman variables'], 'Run the same collection against two environments'),
      d('Authentication', ['API keys, basic auth, bearer tokens', 'OAuth 2.0 in plain words', 'Saving tokens with scripts'], 'Log in once and reuse the token across requests'),
      d('Tests, assertions and chaining', ['pm.test and pm.expect', 'Status, body, header and schema checks', 'Passing IDs between requests'], 'Chain create, read, update, delete with assertions'),
      d('Collection runner and Newman', ['Data-driven runs with CSV and JSON', 'Newman on the command line', 'HTML reports'], 'Run 50 data rows through Newman with a report'),
    ]},
    { module: 'JavaScript and TypeScript for testers (3 weeks)', days: [
      d('Node.js, VS Code and your first script', ['Install Node.js 24, npm, VS Code, Git', 'Running a script with node', 'How we will write code in this course'], 'Push a "hello tester" script to GitHub'),
      d('Variables, types and operators', ['let and const', 'string, number, boolean, null, undefined', 'Arithmetic, comparison and logical operators'], 'Build a test report line from variables'),
      d('Conditions and loops', ['if / else, ternary, switch', 'for, while, for...of', 'break and continue'], 'Classify HTTP status codes and count pass / fail results'),
      d('Functions and scope', ['Declarations and arrow functions', 'Parameters, defaults and return values', 'Scope and closures in plain words'], 'Write helpers: randomEmail, formatDate'),
      d('Arrays and array methods', ['push, pop, slice, splice', 'map, filter, find, reduce', 'Sorting and searching'], 'Summarise a list of test results with array methods'),
      d('Objects, JSON and strings', ['Objects, destructuring and spread', 'JSON.parse and JSON.stringify', 'String methods and regex basics'], 'Read a JSON test-data file and build unique users'),
      d('Asynchronous JavaScript', ['Why browsers and APIs are async', 'Promises and chaining', 'async / await with try / catch'], 'Call a public API with fetch and async / await'),
      d('Modules, npm and packages', ['import / export', 'package.json and npm scripts', 'Installing packages'], 'Split helpers into modules and run them with npm scripts'),
      d('TypeScript setup and types', ['Why TypeScript for automation', 'tsconfig and type inference', 'Union and literal types'], 'Convert your helpers to TypeScript'),
      d('Interfaces, enums and classes', ['Interfaces and type aliases', 'Enums and optional properties', 'Classes, constructors and access modifiers'], 'Model User and Booking and write a BasePage class'),
      d('Inheritance, generics and utility types', ['Inheritance and abstract classes', 'Generic functions', 'Partial, Pick, Omit, Record'], 'Write a typed apiResponse<T> helper'),
      d('Coding round practice', ['Reverse a string, find duplicates, count words', 'Thinking aloud in a coding round', 'Debugging in VS Code'], 'Timed coding test, then live code review'),
    ]},
    { module: 'Playwright UI automation (3 weeks)', days: [
      d('Playwright setup and first test', ['Playwright vs Selenium vs Cypress', 'npm init playwright and project structure', 'playwright.config.ts walk-through'], 'Run the first test in Chromium, Firefox and WebKit'),
      d('Locators', ['getByRole, getByLabel, getByText, getByTestId', 'CSS and XPath when needed', 'Filtering and chaining locators'], 'Locate every element on the login and signup pages'),
      d('Actions and auto-waiting', ['click, fill, press, check, selectOption', 'Hover, drag and drop, keyboard', 'How auto-waiting works'], 'Automate the full signup form'),
      d('Web-first assertions', ['toBeVisible, toHaveText, toHaveURL, toHaveCount', 'Soft assertions', 'Timeouts and expect.poll'], 'Add meaningful assertions to the signup test'),
      d('Frames, dialogs and multiple tabs', ['frameLocator and iframes', 'Alerts, confirms and prompts', 'Popups and new pages'], 'Automate a payment iframe and a popup flow'),
      d('Uploads, downloads, tables and calendars', ['File upload and download', 'Reading and asserting web tables', 'Date pickers'], 'Download a report and check its contents'),
      d('Debugging and the trace viewer', ['Codegen and its limits', 'UI mode and the Inspector', 'Trace viewer, screenshots and videos'], 'Fix a failing test using only its trace'),
      d('Hooks, grouping, tags and annotations', ['describe, beforeEach, afterEach', 'skip, only, fixme, slow', 'Tags and --grep'], 'Organise 20 tests into tagged suites'),
      d('Page Object Model', ['Designing page classes with locators set in the constructor', 'BasePage and reusable components', 'What belongs in a page vs a test'], 'Create page objects for login, search and booking'),
      d('Custom fixtures', ['test.extend and fixture scopes', 'Injecting page objects', 'Worker vs test fixtures'], 'Replace setup code with fixtures'),
      d('Configuration and environments', ['Projects and browsers in config', '.env files and secrets', 'Base URL per environment'], 'Run the suite against QA and staging'),
      d('Test data and login once', ['Data factories and JSON data', 'storageState for authentication', 'Data-driven tests'], 'Add a global login and 10 data-driven tests'),
    ]},
    { module: 'Advanced Playwright', days: [
      d('Network interception and mocking', ['page.route and fulfil', 'Testing error and empty states', 'waitForResponse'], 'Mock a slow and a failing API and test the UI'),
      d('Visual and accessibility testing', ['Screenshot comparisons and thresholds', 'Accessibility checks with axe, and aria snapshots', 'Mobile emulation in brief'], 'Add visual, a11y and aria snapshot checks to 3 pages'),
      d('Parallel runs, retries and flaky tests', ['Workers, fullyParallel and sharding', 'Test locks for shared resources', 'Flaky tests: shuffled order and retry rules by error'], 'Make the suite 4x faster without new flakes'),
    ]},
    { module: 'API automation with Playwright', days: [
      d('API tests with the request fixture', ['request.newContext and baseURL', 'GET, POST, PUT, PATCH, DELETE', 'Headers, params and tokens'], 'Automate CRUD tests for the bookings API'),
      d('Schema validation and typed responses', ['JSON schema checks', 'Typing responses with interfaces', 'Negative and boundary API tests'], 'Add schema and negative tests to the API suite'),
      d('API chaining and test data', ['Create, read, update, delete flows', 'Building data through the API', 'Cleaning up after tests'], 'Build an end-to-end booking flow through the API'),
      d('API plus UI hybrid tests', ['API setup, UI verification', 'API login for fast UI tests', 'API helpers inside the framework'], 'Cut a UI test from 40s to 8s using API setup'),
      d('Database checks from code', ['Connecting to MySQL / Postgres from Node', 'Asserting saved data after UI and API steps', 'Keeping DB helpers safe'], 'Verify a booking in the DB from your test'),
      d('Framework review: UI + API + DB', ['Folder structure review', 'Naming, readability and README', 'What interviewers ask about your framework'], 'Refactor your framework after a live code review'),
    ]},
    { module: 'Performance testing with k6', days: [
      d('Performance testing basics', ['Load, stress, spike and soak tests', 'Response time, throughput, error rate, percentiles', 'Planning a performance test'], 'Write a performance test plan for the bookings API'),
      d('First k6 script', ['Installing k6, virtual users and iterations', 'Checks and thresholds', 'Reading the k6 summary'], 'Load test the login and search endpoints'),
      d('Realistic load scenarios', ['Stages and ramp-up', 'Test data and correlation', 'Scenarios and executors'], 'Run a 15-minute ramp-up test with thresholds'),
      d('Analysing results and finding bottlenecks', ['Reading graphs and percentiles', 'Server-side signals: CPU, DB, slow queries', 'k6 in CI'], 'Write a one-page performance report with findings'),
    ]},
    { module: 'CI/CD: Git, GitHub Actions, Docker and Jenkins', days: [
      d('Git and GitHub for testers', ['Branches, commits and pull requests', 'Merge conflicts', 'Code review on GitHub'], 'Open a pull request for your framework and review a classmate\'s'),
      d('GitHub Actions pipeline', ['Workflow YAML basics', 'Running Playwright on every push', 'HTML reports, traces and videos as artifacts'], 'Make your repo run UI and API tests on every push'),
      d('Docker for test runs', ['Images, containers and Dockerfile', 'The official Playwright image', 'docker compose for app plus tests'], 'Run the full suite in Docker'),
      d('Jenkins, Allure and scheduled runs', ['Jenkins job and pipeline', 'Parameterised and nightly runs with notifications', 'Allure reports and history'], 'Set up a nightly Jenkins run with an Allure report'),
    ]},
    { module: 'AI for testers: agents, skills and testing AI', days: [
      d('How LLMs work, for testers', ['Tokens, context windows and hallucinations', 'Prompting for test design and test data', 'Where AI helps and where it hurts'], 'Generate test scenarios from a user story and review them'),
      d('Playwright MCP and Playwright CLI', ['What MCP is', 'Playwright CLI for coding agents, and when to use which', 'Reviewing AI-generated tests'], 'Explore one page with MCP and with the CLI, draft tests, then fix them'),
      d('Playwright Test Agents: planner, generator, healer', ['Planner: from a live app to a test plan', 'Generator: from the plan to test files', 'Healer: what it may fix and what it can hide'], 'Plan, generate and heal tests for a booking flow'),
      d('Building your own test agent', ['Agents, tools and guardrails', 'A ticket-to-test agent for your framework', 'Reusable agent skills for QA tasks'], 'Build an agent that writes a Playwright test from a ticket'),
      d('Testing AI features with evals', ['Why AI output is non-deterministic', 'Golden examples, rubrics and pass rates', 'Your first eval set in promptfoo'], 'Write an eval set for a chatbot feature'),
      d('Testing RAG apps and AI agents', ['RAG: right document, and an answer that sticks to it', 'Agents: right tool, right inputs, right order', 'Prompt injection checks, and evals in CI'], 'Add RAG, tool-call and prompt-injection checks to your pipeline'),
    ]},
    { module: 'Capstone and SDET interview prep', days: [
      d('Capstone kick-off', ['Pick and scope your capstone app', 'Test strategy: manual, UI, API, DB, performance', 'Repo setup and pipeline'], 'Write the capstone test strategy and set up the repo'),
      d('Capstone build and review', ['Finish UI, API, DB and k6 suites', 'Live code review of each framework', 'README and architecture diagram'], 'Ship the capstone with a green pipeline'),
      d('Capstone demo day', ['Present your framework and test strategy', 'Peer review and Q&A', 'Final fixes and repo polish'], 'Demo your capstone in 10 minutes to the batch'),
      d('Coding round drill: strings and arrays', ['Palindromes, anagrams, vowels, duplicates', 'Two-pointer and frequency-map patterns', 'Time complexity in plain words'], 'Solve 8 timed coding problems in TypeScript'),
      d('Coding round drill: objects, maps and async', ['Group by, flatten, deep compare', 'Map and Set problems', 'Promise and async output questions'], 'Solve 8 more timed problems and review solutions'),
      d('SQL, API and Postman interview drill', ['Rapid-fire SQL queries', 'API status codes, auth and idempotency questions', 'Testing an API you have never seen'], 'Live drill: 20 SQL and API questions in 45 minutes'),
      d('Resume, LinkedIn and GitHub', ['A resume that passes ATS', 'LinkedIn headline and projects', 'Pinning and explaining your GitHub repos'], 'Rewrite your resume and LinkedIn with feedback'),
      d('Technical interview round', ['Playwright, TypeScript, API and SQL questions', 'Explaining your framework in 5 minutes', 'Live coding under time pressure'], 'Record a 5-minute framework walkthrough'),
      d('Scenario and managerial rounds', ['How would you test X?', 'STAR stories: conflict, failure, achievement', 'Salary, notice period and offers'], 'Write and rehearse five STAR stories'),
      d('Mock interviews and graduation', ['Full technical mock interview', 'Managerial mock with feedback', 'Your 30-day job search plan'], 'Two mock rounds on interview.qatechlabs.com'),
    ]},
  ],
};

export const dayCount = (id: string) => (curriculum[id] ?? []).reduce((n, m) => n + m.days.length, 0);
