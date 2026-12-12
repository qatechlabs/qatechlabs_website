import type { Term } from './types';
/** Subjects added after the first release: mobile, Cypress, Python, containers and CI, ISTQB, security and testing AI products. */
export const more: Term[] = [
  // Mobile and Appium
  ['Capabilities (Appium)', 'Mobile', 'The settings sent when an Appium session starts: platform, device, automation engine and the app to launch. Wrong capabilities are the most common reason a session fails to start.', 'desired capabilities appium options'],
  ['UiAutomator2', 'Mobile', 'The Appium driver for Android. It uses Google\'s UI Automator framework to find and act on elements in native Android apps.', 'android driver appium'],
  ['XCUITest', 'Mobile', 'Apple\'s UI testing framework for iOS, and the name of the Appium driver built on it. iOS automation needs a Mac with Xcode.', 'ios driver appium xcode'],
  ['Appium Inspector', 'Mobile', 'A desktop tool that shows the element tree of a running mobile app so you can find locators such as accessibility id, and try actions before writing code.', 'mobile locators inspector'],
  ['Accessibility id', 'Mobile', 'A locator based on the label a mobile element exposes to screen readers. It is the preferred Appium locator because it is stable and works on both Android and iOS.', 'appium locator content-desc'],
  ['Mobile gestures', 'Mobile', 'Touch actions beyond a tap: swipe, scroll, long press, pinch and drag. In Appium they are performed with the W3C Actions API or driver-specific gesture commands.', 'swipe scroll long press pinch tap'],
  ['Deep link', 'Mobile', 'A URL that opens a specific screen inside an app. Tests use deep links to jump straight to the screen under test instead of tapping through the whole app.', 'app link universal link'],
  ['Device farm', 'Mobile', 'A cloud service that provides many real phones and tablets to run tests on, such as BrowserStack, Sauce Labs and AWS Device Farm.', 'real device cloud browserstack sauce labs'],
  ['Interrupt testing', 'Mobile', 'Checking how a mobile app behaves when something interrupts it: an incoming call, a notification, losing network, low battery or being sent to the background.', 'interruption testing mobile'],
  ['APK and IPA', 'Mobile', 'The installable app files: APK (or AAB) for Android and IPA for iOS. Testers install a specific build file to test a specific version.', 'android ios build file aab'],

  // Cypress
  ['cy.intercept', 'Cypress', 'The Cypress command that watches or replaces network requests. It is used to wait for an API call, check what was sent, or return a mocked response.', 'cypress network stub mock intercept'],
  ['Cypress retry-ability', 'Cypress', 'Cypress automatically repeats a query and its assertion until it passes or times out, which removes most manual waits. Actions such as click are not retried.', 'cypress automatic waiting retry'],
  ['Cypress custom command', 'Cypress', 'A reusable command you add to Cypress, such as cy.login(), so repeated steps are written once and called from any test.', 'cypress commands.js'],
  ['Cypress component testing', 'Cypress', 'Mounting and testing a single UI component in a real browser without running the whole application, for React, Vue, Angular and others.', 'component test mount'],
  ['cy.session', 'Cypress', 'A Cypress command that caches cookies and storage after logging in once and restores them in later tests, so the login steps are not repeated.', 'cypress login cache authentication'],

  // Python
  ['pytest', 'Python', 'The most widely used Python test framework. Tests are plain functions that use assert, with fixtures for setup, parameters for data-driven tests and many plugins.', 'python test framework'],
  ['pytest fixture', 'Python', 'A function marked with @pytest.fixture that prepares something a test needs, such as a browser or a database connection, and cleans it up afterwards. Tests receive it by naming it as an argument.', 'python fixtures conftest scope yield'],
  ['conftest.py', 'Python', 'A pytest file whose fixtures and hooks are shared automatically with every test in the same folder and below, with no import needed.', 'pytest shared fixtures'],
  ['Parametrize', 'Python', 'The pytest feature, @pytest.mark.parametrize, that runs one test function with several sets of input and expected values.', 'pytest data driven parameters'],
  ['Virtual environment', 'Python', 'An isolated folder holding a project\'s own Python packages, so different projects can use different versions without conflict. Created with python -m venv.', 'venv python pip requirements.txt'],
  ['Requests library', 'Python', 'The standard Python library for calling HTTP APIs. With pytest it is the common way to write API tests in Python.', 'python api testing requests'],
  ['Robot Framework', 'Python', 'An open-source, keyword-driven automation framework written in Python. Tests read like tables of keywords, and libraries add browser, API and database keywords.', 'keyword driven robot'],

  // Containers and CI
  ['Docker image', 'CI/CD', 'A read-only package containing an application and everything it needs to run. A container is a running instance of an image.', 'image vs container'],
  ['Container', 'CI/CD', 'A lightweight, isolated process started from an image. It shares the host\'s kernel, so it starts in seconds, unlike a virtual machine.', 'docker container vs vm'],
  ['Dockerfile', 'CI/CD', 'A text file of instructions that builds a Docker image: the base image, files to copy, packages to install and the command to run.', 'docker build'],
  ['Docker Compose', 'CI/CD', 'A tool that starts several containers together from one YAML file, for example an application, its database and a mock server for a test run.', 'docker-compose yaml services'],
  ['YAML', 'CI/CD', 'A human-readable configuration format based on indentation. CI pipelines, Docker Compose files and Kubernetes manifests are written in it.', 'yml config'],
  ['CI runner', 'CI/CD', 'The machine or container that executes pipeline jobs. It can be hosted by the CI service or run on your own infrastructure.', 'agent build agent self-hosted runner'],
  ['Build artifact', 'CI/CD', 'A file produced by a pipeline and saved for later, such as a compiled build, a test report, screenshots or Playwright traces.', 'artifacts ci report upload'],
  ['Environment variable', 'CI/CD', 'A named value supplied to a program from outside its code, such as a base URL. Tests read them so the same code runs against different environments.', 'env var config .env'],
  ['Secret', 'CI/CD', 'A sensitive value such as a password, token or API key. It is stored in the CI system\'s secret store, never committed to the repository, and masked in logs.', 'secrets management credentials api key'],
  ['Quality gate', 'CI/CD', 'A rule in the pipeline that blocks a merge or release unless conditions are met, such as all tests passing or coverage above a set level.', 'merge check branch protection'],
  ['Kubernetes', 'CI/CD', 'A system that runs and manages containers across many machines: it starts them, restarts failed ones, scales them and routes traffic to them.', 'k8s orchestration pod'],
  ['Blue-green deployment', 'CI/CD', 'Running two identical production environments. The new version is deployed to the idle one and traffic is switched over, which allows an instant rollback.', 'deployment strategy rollback'],

  // ISTQB
  ['ISTQB', 'ISTQB', 'The International Software Testing Qualifications Board, a non-profit that defines a widely recognised certification scheme and a standard vocabulary for software testing.', 'istqb certification'],
  ['ISTQB Foundation Level (CTFL)', 'ISTQB', 'The entry-level ISTQB certificate. It covers testing fundamentals, testing through the life cycle, static testing, test techniques, test management and tools, and is assessed with a multiple-choice exam.', 'ctfl foundation exam syllabus'],
  ['Seven testing principles', 'ISTQB', 'The ISTQB principles: testing shows the presence of defects, not their absence; exhaustive testing is impossible; early testing saves time and money; defects cluster together; tests wear out (the pesticide paradox); testing depends on context; and absence of errors is a fallacy.', 'principles of testing pesticide paradox defect clustering'],
  ['Pesticide paradox', 'ISTQB', 'Running the same tests again and again stops finding new defects. Tests must be reviewed and new ones added to keep finding problems.', 'tests wear out'],
  ['Defect clustering', 'ISTQB', 'A small number of modules usually contains most of the defects. Testing effort should focus where defects have been found before.', 'pareto 80 20'],
  ['Test basis', 'ISTQB', 'Everything the tests are derived from: requirements, user stories, designs, risk analyses and the code itself.', 'source of tests'],
  ['Test condition', 'ISTQB', 'A testable aspect of the system, such as a function, rule or quality attribute, identified from the test basis. Test cases are designed to cover test conditions.', 'what to test'],
  ['Review types', 'ISTQB', 'The ISTQB forms of static review, from least to most formal: informal review, walkthrough, technical review and inspection.', 'walkthrough inspection technical review informal'],
  ['Test levels and test types', 'ISTQB', 'Levels describe where in development testing happens: component, integration, system and acceptance. Types describe the goal: functional, non-functional, structural and change-related testing.', 'levels vs types'],
  ['Confirmation testing', 'ISTQB', 'The ISTQB name for retesting: running the test that failed again after the fix to confirm the defect is gone.', 'retest'],

  // Security
  ['Broken access control', 'Security', 'A user can act outside their permissions, such as viewing another customer\'s order or opening an admin page. It tops the OWASP Top 10 and is found by testing every action with the wrong role.', 'authorization bypass privilege escalation'],
  ['IDOR', 'Security', 'Insecure Direct Object Reference: changing an id in a URL or request, for example /orders/1001 to /orders/1002, returns someone else\'s data because the server did not check ownership.', 'insecure direct object reference bola'],
  ['Rate limiting', 'Security', 'Restricting how many requests a client may make in a period. Tests check that the limit triggers, usually with status 429, and that login and OTP endpoints cannot be brute-forced.', '429 too many requests throttling brute force'],
  ['HTTPS and TLS', 'Security', 'HTTPS is HTTP sent over TLS, which encrypts traffic and proves the server\'s identity with a certificate. Testers check that HTTP redirects to HTTPS and that certificates are valid.', 'ssl certificate encryption'],
  ['Session management', 'Security', 'How an application keeps a user logged in. Tests check that sessions expire, are invalidated on logout, change after login, and that cookies carry the Secure and HttpOnly flags.', 'cookies session timeout logout'],
  ['Input validation', 'Security', 'Checking on the server that every input has the expected type, length, format and range. Validation only in the browser can be bypassed by calling the API directly.', 'server side validation sanitization'],
  ['Fuzz testing', 'Security', 'Sending large amounts of random, malformed or unexpected input to find crashes and vulnerabilities that planned test cases miss.', 'fuzzing'],
  ['Vulnerability scan', 'Security', 'An automated check of an application or its dependencies against known weaknesses. It is faster and shallower than a penetration test.', 'dependency scan sca vulnerability assessment'],
  ['OWASP ZAP', 'Security', 'A free, open-source security scanner. It sits between the browser and the application, records traffic and actively probes for common vulnerabilities.', 'zap zed attack proxy dast'],
  ['Burp Suite', 'Security', 'A widely used tool for manual web security testing. Its proxy lets you intercept, change and replay requests to see how the server responds.', 'burp proxy portswigger'],
  ['CORS', 'Security', 'Cross-Origin Resource Sharing: browser rules, controlled by server headers, that decide whether a page on one site may call an API on another. A wildcard that also allows credentials is a common misconfiguration.', 'cross origin access-control-allow-origin'],

  // Testing AI products
  ['Groundedness', 'AI for QA', 'Whether every claim in an AI answer is supported by the source documents it was given. It is the main quality measure for RAG systems.', 'faithfulness rag evaluation'],
  ['Jailbreak', 'AI for QA', 'A prompt written to make a model ignore its safety rules, for example through role play or an invented scenario. Testers try known patterns to confirm the guardrails hold.', 'jailbreaking safety bypass'],
  ['System prompt leakage', 'AI for QA', 'When a user gets an AI feature to reveal its hidden instructions. Test by asking for them directly and indirectly, and check that nothing sensitive is stored in them.', 'prompt leak reveal instructions'],
  ['Regression eval', 'AI for QA', 'Running the same eval dataset before and after a change to a prompt, model or document set, to see what improved and what broke.', 'ai regression testing evals'],
  ['Metamorphic testing', 'AI for QA', 'Testing without a known expected answer by checking a relationship between outputs: for example, rephrasing a question should not change the facts in the answer.', 'metamorphic relation test oracle problem'],
  ['Time to first token', 'AI for QA', 'How long a user waits before an AI answer starts to appear. With streaming it matters more to the experience than the total response time.', 'ttft latency streaming'],
  ['Token cost', 'AI for QA', 'What a model request costs, based on the tokens read and written. Tests should measure cost per request, since long inputs and long answers raise it quickly.', 'ai cost pricing tokens'],
  ['Chunking', 'AI for QA', 'Splitting documents into smaller pieces before storing them for retrieval. Chunks that are too large or too small are a frequent cause of poor RAG answers.', 'rag chunk size splitting documents'],
  ['Retrieval quality', 'AI for QA', 'Whether a RAG system fetched the right documents for a question. It is tested separately from the answer: if retrieval is wrong, the answer cannot be right.', 'recall precision rag retrieval'],
  ['Agent evaluation', 'AI for QA', 'Testing an AI agent on whole tasks: whether it reached the goal, which tools it called, how many steps it took and whether it did anything it should not have.', 'agent testing tool calls trajectory'],
];
