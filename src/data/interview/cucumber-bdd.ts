/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'What BDD is and is not': [
    ['What is BDD?', 'Behaviour Driven Development: the team agrees on behaviour through concrete examples written in plain language, which become automated acceptance tests and living documentation.'],
    ['BDD vs TDD?', 'TDD is a developer practice of writing a failing unit test before code. BDD focuses on business behaviour and shared understanding, written in Gherkin that non-technical people can read.'],
    ['Is Cucumber the same as BDD?', 'No. Cucumber is a tool that runs Gherkin scenarios. BDD is the collaboration practice; using Cucumber without the conversations is just test automation with extra layers.'],
  ],
  'Three amigos and example mapping': [
    ['Who are the three amigos?', 'Business (product owner), development and testing. They discuss a story together before it is built.'],
    ['What is example mapping?', 'A short session using cards: the story, its rules, examples for each rule and open questions. Examples become scenarios.'],
    ['What value does a tester bring in these sessions?', 'Edge cases, negative paths and questions that expose unclear rules before any code is written.'],
  ],
  'BDD in real teams': [
    ['When is BDD not a good fit?', 'For purely technical tests, or when the business never reads or writes scenarios. Then plain test code is simpler.'],
    ['What are common BDD anti-patterns?', 'UI-click-level scenarios, very long scenarios, scenarios depending on each other, and writing Gherkin after the code just for reports.'],
    ['What is living documentation?', 'Feature files that always describe current behaviour because they run in CI and fail when behaviour changes.'],
  ],
  'Gherkin syntax': [
    ['What are the Gherkin keywords?', 'Feature, Rule, Background, Scenario (Example), Scenario Outline, Examples, Given, When, Then, And, But, plus tags and comments.'],
    ['Given vs When vs Then?', 'Given sets up context, When is the action, Then checks the outcome.'],
    ['What is Background?', 'Steps that run before every scenario in a feature file, like logging in. Keep it short and relevant to all scenarios.'],
  ],
  'Scenario Outline and data': [
    ['Scenario vs Scenario Outline?', 'A Scenario runs once. A Scenario Outline runs once per row in its Examples table, using <placeholders>.'],
    ['Examples table vs Data Table?', 'An Examples table repeats the whole scenario per row. A Data Table passes structured data into a single step.'],
    ['How do you pass a large JSON body into a step?', 'Use a Doc String (triple quotes) or point to a file name in the step.'],
  ],
  'Writing good scenarios': [
    ['Declarative vs imperative scenarios?', 'Imperative lists UI clicks ("I click Submit"). Declarative describes behaviour ("When I place an order"). Declarative is easier to read and survives UI changes.'],
    ['How long should a scenario be?', 'Ideally 3 to 7 steps, testing one behaviour.'],
    ['Should Then steps check the UI or the business result?', 'The business result the user cares about, e.g. "Then the order is confirmed with a delivery date".'],
  ],
  'Project setup': [
    ['What dependencies does a Cucumber Java project need?', 'cucumber-java, a runner (cucumber-testng or cucumber-junit-platform-engine), selenium-java, and optionally cucumber-picocontainer for dependency injection.'],
    ['Where do feature files live?', 'Usually src/test/resources/features, while step definitions live in src/test/java.'],
    ['What happens when a step has no definition?', 'The scenario is marked undefined and Cucumber prints a snippet you can paste as a starting point.'],
  ],
  'Step definitions': [
    ['How does Cucumber match a step to code?', 'Through Cucumber expressions or regex in @Given/@When/@Then annotations. The glue option tells Cucumber which packages to scan.'],
    ['Cucumber expressions vs regex?', 'Cucumber expressions are simpler ({int}, {string}, {word}). Regex gives more control for complex patterns.'],
    ['What is an ambiguous step?', 'When two step definitions match the same text. Cucumber fails; make the expressions more specific.'],
  ],
  'Runner and tags': [
    ['What does the runner class do?', 'It tells Cucumber where features and glue are, which tags to run, and which plugins (reports) to use, through @CucumberOptions.'],
    ['How do you run only @smoke but not @wip?', 'tags = "@smoke and not @wip".'],
    ['What is dryRun?', 'dryRun = true checks that every step has a definition without executing anything.'],
  ],
  'Hooks': [
    ['What are hooks in Cucumber?', '@Before and @After run around every scenario; @BeforeStep and @AfterStep around every step; @BeforeAll and @AfterAll once per run.'],
    ['How do you take a screenshot on failure?', 'In @After(Scenario scenario), if scenario.isFailed(), take a screenshot and scenario.attach(bytes, "image/png", name).'],
    ['What are tagged hooks?', 'Hooks that run only for scenarios with a tag, e.g. @Before("@db") to prepare database data.'],
  ],
  'Practice day': [
    ['How do you reuse steps across features?', 'Write steps in business language, keep them generic with parameters, and organise step classes by domain, not by feature file.'],
    ['How do you debug a failing scenario?', 'Run it alone by tag or line number, add logs, check the screenshot from the After hook, and debug the step definition in the IDE.'],
    ['Where do assertions belong?', 'In Then steps. Given and When steps prepare and act; they should not assert business results.'],
  ],
  'Page Objects with Cucumber': [
    ['How do Page Objects fit with Cucumber?', 'Step definitions stay thin and call page object methods. Locators and UI logic live only in page classes.'],
    ['Why keep step definitions thin?', 'So changes in the UI are fixed in page objects, and steps can be reused across features.'],
    ['Can a step call another step?', 'Avoid it. Extract the shared logic into a helper or page method and call that from both steps.'],
  ],
  'Sharing state with PicoContainer': [
    ['How do you share data between step definition classes?', 'Use dependency injection (PicoContainer): create a TestContext class and inject it through constructors. Each scenario gets a fresh instance.'],
    ['Why not use static variables?', 'Static state leaks between scenarios and breaks parallel runs.'],
    ['What can a test context hold?', 'The WebDriver, page objects, created IDs, API responses and test data needed by later steps.'],
  ],
  'Driver factory, config and environments': [
    ['How do you make the driver thread-safe for parallel scenarios?', 'Create it in a factory and store it in a ThreadLocal<WebDriver>, set up in @Before and quit in @After.'],
    ['How do you switch environments?', 'Read env from a system property and load matching config (URLs, users) from properties or YAML files.'],
    ['Where should the browser be started?', 'In a @Before hook or lazily in the context, never inside step definitions.'],
  ],
  'Framework review': [
    ['Explain your Cucumber framework.', 'Features in business language, thin steps, page objects, PicoContainer for state, ThreadLocal driver, hooks for setup and screenshots, tags for suites, Allure reports, Jenkins runs.'],
    ['How do you organise feature files?', 'By business capability (checkout, accounts), with tags for priority and type.'],
    ['How do you avoid step explosion?', 'Parameterise steps, write declaratively, review new steps before adding them, and delete unused ones.'],
  ],
  'Framework practice': [
    ['How do you handle test data in BDD?', 'Readable data in Examples for business-relevant values, and technical data (IDs, emails) generated in code or loaded from files.'],
    ['Who writes feature files in your team?', 'Ideally drafted together in three amigos, then refined by QA, and reviewed by the product owner.'],
    ['How many scenarios should go in one feature?', 'Enough to cover the rules of that feature; usually under 10 to 15 so the file stays readable.'],
  ],
  'Data-driven scenarios': [
    ['How do you read Excel or JSON data in Cucumber?', 'Pass a key or file name in the step, read the data with a helper (Apache POI or Jackson) and store it in the context.'],
    ['When is an Examples table the wrong choice?', 'When there are many technical columns or hundreds of rows. Business readers cannot follow it; use external data instead.'],
    ['How do you clean up data after scenarios?', 'Delete created records in an @After hook, ideally through an API.'],
  ],
  'API scenarios with Rest Assured': [
    ['Can you test APIs with Cucumber?', 'Yes. Steps call Rest Assured: Given a payload, When I send POST /users, Then the status is 201 and the body has an id.'],
    ['Where do you store the response between steps?', 'In the injected test context, so later Then steps can assert on it.'],
    ['How do you keep API scenarios readable?', 'Describe the business action (When I create a user) rather than HTTP details in every step.'],
  ],
  'Mixing UI and API steps': [
    ['Why create test data via API in UI scenarios?', 'It makes Given steps fast and reliable, so the UI test focuses on the behaviour under test.'],
    ['Give an example of a hybrid scenario.', 'Given a customer with 3 past orders exists (API), When they open order history (UI), Then they see 3 orders.'],
    ['How do you verify a UI action in the backend?', 'After the UI step, call the API or query the database in a Then step to confirm the data was saved.'],
  ],
  'Parallel execution': [
    ['How do you run Cucumber scenarios in parallel?', 'With cucumber-testng, override scenarios() with @DataProvider(parallel = true) and set the thread count; with JUnit 5 use cucumber.execution.parallel.enabled=true.'],
    ['What breaks in parallel runs?', 'Static drivers, shared test data and scenarios that depend on each other.'],
    ['How do you re-run failed scenarios?', 'Use the rerun plugin to write failed scenarios to a file, then run that file with a second runner.'],
  ],
  'Reports': [
    ['What reports can Cucumber produce?', 'Built-in HTML and JSON, plus Extent (via an adapter) and Allure plugins.'],
    ['How do you attach screenshots to reports?', 'scenario.attach() in an After hook; the plugins pick up the attachment.'],
    ['Why do business people like BDD reports?', 'They read like the agreed behaviour, showing which business rules pass or fail.'],
  ],
  'Jenkins pipeline': [
    ['How do you run a specific tag in Jenkins?', 'Make tags a build parameter and pass it: mvn test -Dcucumber.filter.tags="$TAGS".'],
    ['How do you publish Cucumber reports in Jenkins?', 'Use the Cucumber Reports or Allure Jenkins plugin, pointing at the JSON or allure-results output.'],
    ['Nightly vs on-every-push runs?', 'Run a quick @smoke set on every push and the full regression nightly.'],
  ],
  'Capstone build and walkthrough': [
    ['Walk me through one feature end to end.', 'Show the feature file, the step definitions it uses, the page objects behind them, the hook that starts the driver and the report output.'],
    ['What was the hardest part of your BDD project?', 'Use STAR: e.g. step explosion with 200 steps, fixed by parameterising and refactoring to 60 reusable steps.'],
    ['How do you measure BDD success?', 'Fewer misunderstandings in stories, scenarios reviewed by business, stable automated runs, and fewer bugs found late.'],
  ],
  'Interview prep and mock': [
    ['Tell me about yourself.', 'Two minutes: background, stack (Java, Selenium, Cucumber, Rest Assured, Jenkins), how you work with business in BDD, one result with numbers.'],
    ['Why use Cucumber instead of plain TestNG?', 'When the business reads and agrees on scenarios, Cucumber turns them into executable documentation. Without that, plain TestNG is simpler.'],
    ['What questions do you have for us?', 'Ask whether product owners join three amigos, how feature files are reviewed, and how CI runs the suites.'],
  ],
};
