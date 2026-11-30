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
      d('Course kick-off and setup', ['How the 12 weeks run, projects and code reviews', 'Install Node.js, npm, VS Code, Git', 'Your first script with node'], 'Set up your machine and push a "hello tester" script to GitHub'),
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
      d('Classes and OOP in TypeScript', ['Classes, constructors, access modifiers', 'Inheritance and abstract classes', 'Why Page Objects are classes'], 'Build a BasePage and a LoginPage class (no browser yet)'),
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
      d('Page Object Model', ['Designing page classes', 'BasePage and reusable components', 'What belongs in a page vs a test'], 'Create page objects for login, products and cart'),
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
    { module: 'Advanced Playwright and Playwright MCP', days: [
      d('Network interception and mocking', ['page.route and fulfilling responses', 'Testing error states', 'Waiting for requests and responses'], 'Mock a slow and a failing API and test the UI'),
      d('Visual, accessibility and mobile', ['Screenshot comparisons', 'Accessibility checks with axe', 'Mobile emulation and devices'], 'Add visual and a11y checks to 3 pages'),
      d('Parallel runs and sharding', ['Workers and fullyParallel', 'Sharding across machines', 'Handling flaky tests'], 'Run the suite 4x faster with workers'),
      d('Playwright MCP server', ['What MCP is and why it matters', 'Letting an AI agent drive the browser', 'Generating and reviewing tests with MCP'], 'Use Playwright MCP to explore a page and draft tests, then fix them'),
    ]},
    { module: 'CI/CD: GitHub Actions, Jenkins and Docker', days: [
      d('Git and GitHub workflow', ['Branches, commits, pull requests', 'Code review on GitHub', 'Keeping secrets out of Git'], 'Open a pull request with your framework'),
      d('GitHub Actions pipeline', ['Workflow YAML basics', 'Running Playwright on every push', 'Artifacts: HTML report, traces, videos'], 'Make your repo run tests on every push'),
      d('Docker for consistent runs', ['Images, containers, Dockerfile', 'Official Playwright Docker image', 'Running tests in a container'], 'Run the suite in Docker locally and in CI'),
      d('Jenkins and reporting', ['Jenkins job and pipeline', 'Scheduled and parameterised runs', 'Allure reports and notifications'], 'Set up a nightly Jenkins run with Allure'),
    ]},
    { module: 'AI for testers: agents and skills', days: [
      d('How LLMs work for testers', ['Tokens, context, hallucinations', 'Prompting for test design and data', 'Where AI helps and where it hurts'], 'Generate test scenarios from a user story and review them'),
      d('Building an app with an AI coding agent', ['Agent workflow: plan, code, review', 'Creating the course practice app', 'Reading AI-written code critically'], 'Build a small bookings app with an AI agent'),
      d('Creating your own AI agent', ['Agents, tools and MCP servers', 'A test-generation agent for your framework', 'Guardrails and reviews'], 'Build an agent that writes a Playwright test from a ticket'),
      d('Skills and testing AI features', ['Reusable agent skills for QA tasks', 'Self-healing locators: promise vs reality', 'Testing AI features: evals and guardrails'], 'Write a QA skill and evaluate an AI feature'),
    ]},
    { module: 'Capstone and interview prep', days: [
      d('Capstone build', ['Scope the final project', 'UI + API suites for your AI-built app', 'Pipeline in CI'], 'Complete the capstone feature set'),
      d('Capstone review', ['Code review of each framework', 'Refactoring and README', 'Presenting your framework'], 'Fix review comments and polish the repo'),
      d('Interview preparation', ['Playwright, TypeScript and API questions', 'Explaining your framework in 5 minutes', 'Resume and LinkedIn review'], 'Record a 5-minute framework walkthrough'),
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
};

export const dayCount = (id: string) => (curriculum[id] ?? []).reduce((n, m) => n + m.days.length, 0);
