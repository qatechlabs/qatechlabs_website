/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'Setup and first Java program': [
    ['Difference between JDK, JRE and JVM?', 'The JVM runs bytecode. The JRE is the JVM plus core libraries needed to run Java. The JDK is the JRE plus tools to develop (javac, debugger). You need the JDK to write Selenium tests.'],
    ['Why is main() public static void?', 'public so the JVM can call it from outside, static so it runs without creating an object, void because it returns nothing to the JVM.'],
    ['What makes Java platform independent?', 'Code compiles to bytecode, not machine code, and each OS has its own JVM that runs the same bytecode.'],
  ],
  'Data types, operators and control flow': [
    ['What are the primitive types in Java?', 'byte, short, int, long, float, double, char and boolean. Everything else (String, arrays, objects) is a reference type.'],
    ['Difference between == and equals() for Strings?', '== compares references (same object in memory). equals() compares content. Always use equals() to compare text from the UI.'],
    ['Difference between break and continue?', 'break exits the loop completely. continue skips the rest of the current iteration and moves to the next one.'],
  ],
  'Strings and arrays': [
    ['Why is String immutable?', 'For security, thread safety and the string pool: many references can share one object safely. Any "change" creates a new String.'],
    ['String vs StringBuilder vs StringBuffer?', 'String is immutable. StringBuilder is mutable and fast but not thread-safe. StringBuffer is mutable and synchronised (thread-safe, slower). Use StringBuilder in loops.'],
    ['Write a program to count each character in a string.', 'Loop over toCharArray() and store counts in a HashMap<Character, Integer> using getOrDefault(c, 0) + 1. O(n) time.'],
  ],
  'Collections': [
    ['ArrayList vs LinkedList?', 'ArrayList is backed by an array: fast index access, slower inserts in the middle. LinkedList is a chain of nodes: fast inserts and removals, slow index access.'],
    ['HashMap vs HashSet?', 'HashMap stores key-value pairs with unique keys. HashSet stores unique values only (internally it uses a HashMap).'],
    ['List vs Set?', 'A List keeps insertion order and allows duplicates. A Set does not allow duplicates; HashSet has no order, LinkedHashSet keeps insertion order, TreeSet sorts.'],
  ],
  'Classes and objects': [
    ['What is a constructor?', 'A special method with the class name and no return type that runs when an object is created. In a page class it receives the WebDriver.'],
    ['What does the static keyword mean?', 'The member belongs to the class, not to objects. One copy is shared, and you can call it without creating an object.'],
    ['What is the this keyword?', 'A reference to the current object, used to tell fields apart from parameters with the same name: this.driver = driver.'],
  ],
  'Inheritance and polymorphism': [
    ['Method overloading vs overriding?', 'Overloading: same method name, different parameters, in the same class (compile time). Overriding: a subclass redefines a parent method with the same signature (runtime).'],
    ['Where have you used inheritance in your framework?', 'Test classes extend BaseTest (driver setup and teardown), and page classes extend BasePage (common waits and actions).'],
    ['Why does Java not support multiple inheritance with classes?', 'To avoid the diamond problem where two parents have the same method. Java allows multiple interfaces instead.'],
  ],
  'Abstraction and interfaces': [
    ['Is WebDriver a class or an interface?', 'An interface. ChromeDriver, FirefoxDriver and EdgeDriver implement it (via RemoteWebDriver), which is why we write WebDriver driver = new ChromeDriver().'],
    ['Abstract class vs interface?', 'An abstract class can have state, constructors and implemented methods; a class can extend only one. An interface defines a contract; a class can implement many.'],
    ['What is encapsulation and where is it in POM?', 'Hiding data behind methods. Locators are private fields in a page class, and tests use public methods like login().'],
  ],
  'Exceptions and file handling': [
    ['Checked vs unchecked exceptions?', 'Checked exceptions (IOException) must be handled or declared at compile time. Unchecked (NullPointerException, NoSuchElementException) extend RuntimeException and are not forced.'],
    ['Difference between throw and throws?', 'throw actually raises an exception inside a method. throws in a method signature declares that the method may pass an exception to the caller.'],
    ['How do you read a config.properties file?', 'Create a Properties object, load it with a FileInputStream (in try-with-resources), and call getProperty("url").'],
  ],
  'Selenium architecture and setup': [
    ['Explain Selenium 4 architecture.', 'Client library (Java) sends W3C WebDriver protocol commands over HTTP to the browser driver (chromedriver), which controls the browser and returns the result.'],
    ['What is Selenium Manager?', 'Built into Selenium 4.6+, it automatically downloads the right driver for your browser version, so WebDriverManager or manual driver paths are no longer needed.'],
    ['What are the components of Selenium?', 'WebDriver (browser automation API), Grid (run tests on many machines and browsers) and IDE (record and playback).'],
  ],
  'Browser commands and locators': [
    ['Difference between close() and quit()?', 'close() closes the current window. quit() closes all windows and ends the driver session. Use quit() in teardown.'],
    ['Which locator do you prefer and why?', 'id first (unique and fast), then name or a stable data-test attribute via CSS, then XPath when you need text or relationships.'],
    ['get() vs navigate().to()?', 'Both open a URL and wait for page load. navigate() also gives back(), forward() and refresh().'],
  ],
  'XPath in depth': [
    ['Absolute vs relative XPath?', 'Absolute starts from the root (/html/body/...) and breaks with any layout change. Relative starts with // and targets attributes or text, so it is more stable.'],
    ['How do you write XPath for dynamic IDs?', 'Use contains() or starts-with(): //input[starts-with(@id,"user_")], or anchor on stable text or nearby labels.'],
    ['Give an example of an XPath axis.', '//label[text()="Email"]/following-sibling::input finds the input next to a label. Other axes: parent, ancestor, preceding-sibling, descendant.'],
  ],
  'WebElements and form controls': [
    ['How do you select from a dropdown?', 'For a <select>, wrap it in new Select(element) and use selectByVisibleText, selectByValue or selectByIndex. Custom dropdowns need clicks.'],
    ['How do you check if a checkbox is selected?', 'element.isSelected() returns true or false. Click only if it is not already in the state you want.'],
    ['How do you clear and type into a field?', 'element.clear() then element.sendKeys("value"). If clear() does not work on a React field, select all with Keys.CONTROL + "a" and type.'],
  ],
  'WebElement methods': [
    ['findElement vs findElements?', 'findElement returns the first match or throws NoSuchElementException. findElements returns a list, empty if nothing matches, which is handy for checking absence.'],
    ['getText() vs getAttribute("value")?', 'getText() returns visible text of an element. Input fields keep typed text in the value attribute, so use getAttribute("value") (or getDomProperty).'],
    ['How do you verify all links on a page are working?', 'Collect all <a> elements, read href, send an HTTP request to each (HttpURLConnection) and flag responses of 400 or above.'],
  ],
  'Waits': [
    ['Implicit vs explicit vs fluent wait?', 'Implicit sets a global wait for finding elements. Explicit (WebDriverWait) waits for a specific condition. Fluent is explicit with custom polling and ignored exceptions.'],
    ['Why should you not mix implicit and explicit waits?', 'They can combine unpredictably and cause long, inconsistent wait times. Use explicit waits only.'],
    ['Why avoid Thread.sleep()?', 'It always waits the full time, slowing the suite, and still fails if the app is slower than expected. Explicit waits return as soon as the condition is true.'],
  ],
  'Alerts, frames and windows': [
    ['How do you handle an alert?', 'driver.switchTo().alert() then accept(), dismiss(), getText() or sendKeys(). Wait with ExpectedConditions.alertIsPresent() first.'],
    ['How do you switch into an iframe?', 'driver.switchTo().frame(index | nameOrId | WebElement). Return with switchTo().defaultContent() or parentFrame().'],
    ['How do you handle multiple windows?', 'Store the parent getWindowHandle(), loop over getWindowHandles(), switchTo().window(handle) for the new one, then switch back.'],
  ],
  'Actions class': [
    ['How do you perform mouse hover?', 'new Actions(driver).moveToElement(menu).perform(). Always end the chain with perform().'],
    ['How do you right-click and double-click?', 'actions.contextClick(element).perform() and actions.doubleClick(element).perform().'],
    ['How do you do drag and drop?', 'actions.dragAndDrop(source, target).perform(), or clickAndHold(source).moveToElement(target).release().perform() when the simple method fails.'],
  ],
  'JavaScriptExecutor and screenshots': [
    ['When do you use JavaScriptExecutor?', 'To scroll, click elements hidden behind overlays, read values not exposed in the DOM, or set values. Use it sparingly because it bypasses real user behaviour.'],
    ['How do you take a screenshot?', '((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE), then copy it to a folder. Selenium 4 can also screenshot a single WebElement.'],
    ['How do you upload a file?', 'Call sendKeys with the absolute file path on the <input type="file"> element. No need to deal with the OS dialog.'],
  ],
  'Web tables and calendars': [
    ['How do you read a value from a web table?', 'Locate the row with XPath by text, e.g. //tr[td[text()="Rahul"]]/td[3], or loop over rows and cells with findElements.'],
    ['How do you handle pagination?', 'Loop: search the current page, if not found click Next until it is disabled, with a wait for the table to refresh each time.'],
    ['How do you select a date from a date picker?', 'If the input accepts typing, sendKeys the date. Otherwise open it, move month by month until the header matches, then click the day.'],
  ],
  'Dynamic elements and synchronisation': [
    ['What is StaleElementReferenceException and how do you fix it?', 'The element was found, but the DOM re-rendered so the reference is invalid. Re-find the element after the change, or wait with ExpectedConditions.refreshed or stalenessOf.'],
    ['ElementNotInteractableException vs ElementClickInterceptedException?', 'Not interactable: hidden or disabled. Click intercepted: another element (overlay, loader) covers it. Wait for it to be clickable or for the overlay to disappear.'],
    ['How do you handle AJAX content?', 'Wait for the result, not for time: visibilityOf, textToBePresentInElement, or numberOfElementsToBeMoreThan.'],
  ],
  'TestNG basics': [
    ['Order of TestNG annotations?', '@BeforeSuite, @BeforeTest, @BeforeClass, @BeforeMethod, @Test, @AfterMethod, @AfterClass, @AfterTest, @AfterSuite.'],
    ['Hard assert vs soft assert?', 'Assert stops the test at the first failure. SoftAssert collects failures and reports them all when assertAll() is called.'],
    ['What is testng.xml used for?', 'Defining suites, tests, classes, groups, parameters, parallel mode and listeners, so you can run different sets without changing code.'],
  ],
  'Grouping and data': [
    ['How do you run only smoke tests?', 'Use @Test(groups = "smoke") and include that group in testng.xml, or pass -Dgroups=smoke with Maven.'],
    ['@Parameters vs @DataProvider?', '@Parameters reads single values from testng.xml. @DataProvider returns Object[][] to run one test many times with different data.'],
    ['What do priority and dependsOnMethods do?', 'priority sets execution order. dependsOnMethods skips a test if the one it depends on fails. Avoid heavy dependencies, as tests should be independent.'],
  ],
  'Parallel runs and listeners': [
    ['How do you run tests in parallel?', 'Set parallel="methods|classes|tests" and thread-count in testng.xml. The driver must be thread-safe, usually a ThreadLocal<WebDriver>.'],
    ['Why use ThreadLocal for the driver?', 'Each thread gets its own WebDriver instance, so parallel tests do not share or close each other\'s browser.'],
    ['How do you take a screenshot only on failure?', 'Implement ITestListener and take the screenshot in onTestFailure, then attach it to the report.'],
  ],
  'TestNG practice day': [
    ['How do you re-run failed tests?', 'Implement IRetryAnalyzer for automatic retries, or run the generated testng-failed.xml after the run.'],
    ['What is invocationCount?', '@Test(invocationCount = 5) runs the same test five times, useful for checking stability.'],
    ['How do you skip a test conditionally?', 'Throw new SkipException("reason") inside the test or a @BeforeMethod.'],
  ],
  'Page Object Model': [
    ['What is POM and why use it?', 'Each page is a class with its locators and actions. Tests call page methods, so a UI change is fixed in one place and tests stay readable.'],
    ['What is PageFactory?', 'A helper that initialises @FindBy fields with PageFactory.initElements. Many teams now prefer By locators with explicit waits because PageFactory proxies can go stale.'],
    ['What should a page method return?', 'The next page object when navigation happens (login() returns HomePage), which creates fluent, readable tests.'],
  ],
  'Config and environments': [
    ['How do you switch browsers without changing code?', 'Read browser from config.properties or a -Dbrowser system property, and create the driver in a factory with a switch.'],
    ['How do you run on different environments?', 'Keep a properties file per environment (qa, staging) and choose one with -Denv=qa.'],
    ['How do you run tests headless?', 'Add the --headless=new argument to ChromeOptions. Useful in CI where there is no display.'],
  ],
  'Data-driven framework': [
    ['How do you read data from Excel?', 'Use Apache POI: open the workbook with XSSFWorkbook, get the sheet, loop rows and cells, and return the data as Object[][] to a DataProvider.'],
    ['Excel vs JSON for test data?', 'Excel is easy for non-coders to edit. JSON fits nested data, version control and API tests better. Many frameworks use both.'],
    ['What frameworks types do you know?', 'Linear, modular, data-driven, keyword-driven, hybrid and BDD. Most real projects are hybrid: POM plus data-driven plus TestNG.'],
  ],
  'Logging and utilities': [
    ['Why add logging to a framework?', 'Logs show which step was running and with what data when a test fails, which makes failures faster to diagnose, especially in CI.'],
    ['What utilities does a framework usually have?', 'Wait helpers, screenshot utility, config reader, Excel/JSON reader, date and random data helpers, and an email or report sender.'],
    ['How do you configure Log4j2?', 'Add the dependency, create log4j2.xml with appenders (console, file) and levels, and get a logger with LogManager.getLogger(MyClass.class).'],
  ],
  'Framework review': [
    ['Explain your framework in two minutes.', 'Hybrid framework: Java, Selenium 4, TestNG, POM, Maven. Config per environment, Excel/JSON data, ThreadLocal driver for parallel, Extent reports with screenshots, runs from Jenkins nightly.'],
    ['What design patterns have you used?', 'Page Object, Factory (driver factory), Singleton (config reader), Builder (test data) and Strategy for different browsers.'],
    ['How do you keep tests independent?', 'Fresh browser per test, each test creates its own data, no reliance on execution order.'],
  ],
  'Framework practice': [
    ['How do you decide which test cases to automate?', 'Stable, high-value, repetitive cases: regression, smoke, data-heavy flows. Leave one-off, highly visual or frequently changing features manual.'],
    ['How do you handle a test that fails randomly?', 'Find the cause from logs and screenshots: usually waits, shared data or environment. Fix it, then use retries only as a temporary safety net.'],
    ['What is your automation coverage and pass rate?', 'Know your numbers, e.g. 300 regression cases automated, 95%+ stable pass rate, runtime cut from 3 days manual to 2 hours.'],
  ],
  'Maven in depth': [
    ['What is Maven and why use it?', 'A build tool that manages dependencies from pom.xml, a standard folder structure and a lifecycle (compile, test, package) so tests run the same everywhere.'],
    ['What does the Surefire plugin do?', 'It runs tests during mvn test. You point it at testng.xml and pass system properties through it.'],
    ['What is the Maven lifecycle?', 'validate, compile, test, package, verify, install, deploy. Running a phase runs all phases before it.'],
  ],
  'Extent Reports': [
    ['How do you integrate Extent Reports?', 'Create one ExtentReports with a SparkReporter, create a test in onTestStart (listener), log pass/fail, attach screenshots on failure, and flush() at the end.'],
    ['How do you make Extent thread-safe?', 'Store the ExtentTest in a ThreadLocal so parallel tests log to their own entries.'],
    ['What do you include in a report?', 'Test name, steps, status, failure reason, screenshot, browser and environment, and execution time.'],
  ],
  'Allure reports': [
    ['How does Allure work?', 'A listener writes results to allure-results during the run; allure generate or serve builds an HTML report with steps, attachments and history.'],
    ['How do you add steps and attachments?', 'Annotate methods with @Step and add files with @Attachment or Allure.addAttachment.'],
    ['Extent vs Allure?', 'Extent is simple and self-contained. Allure gives richer history, trends, categories and CI plugins.'],
  ],
  'Git and GitHub': [
    ['git pull vs git fetch?', 'fetch downloads remote changes without touching your files. pull is fetch plus merge into your current branch.'],
    ['How do you undo a commit you have not pushed?', 'git reset --soft HEAD~1 keeps the changes staged; git revert creates a new commit that undoes a pushed one safely.'],
    ['What is a pull request?', 'A request to merge your branch into another, where teammates review the changes and CI runs before merging.'],
  ],
  'Jenkins setup and jobs': [
    ['How do you run Selenium tests in Jenkins?', 'Create a Maven or pipeline job, pull the repo from GitHub, run mvn test with parameters, and publish the report after the build.'],
    ['What is a Jenkins agent?', 'A machine (node) that runs builds for the Jenkins controller. Browser tests often run on agents with browsers installed or in Docker.'],
    ['How do you trigger a build automatically?', 'With a webhook on push, a schedule (cron), or after another job (upstream trigger).'],
  ],
  'Pipelines, schedules and Grid': [
    ['What is Selenium Grid?', 'A hub that receives tests and routes them to nodes with different browsers and OSes, so tests run in parallel across machines.'],
    ['How do you connect a test to Grid?', 'Use new RemoteWebDriver(new URL(gridUrl), options) instead of a local ChromeDriver.'],
    ['How do you run parameterised builds?', 'Add parameters (browser, env, groups) in Jenkins and pass them to Maven: mvn test -Dbrowser=$BROWSER.'],
  ],
  'CI practice and troubleshooting': [
    ['Tests pass locally but fail in Jenkins. What do you check?', 'Headless and screen size, browser and driver versions, environment URLs and credentials, timing (slower agents), and file paths or permissions.'],
    ['How do you make tests faster in CI?', 'Run in parallel, use headless browsers, set up data through APIs, and split smoke and full regression.'],
    ['How do you notify the team of results?', 'Email or Slack plugin with pass/fail counts and a link to the report.'],
  ],
  'Capstone: e-commerce automation': [
    ['What scenarios did you automate in the capstone?', 'Search, filters, add to cart, cart updates, checkout with different payment data, order history, and negative login cases.'],
    ['How did you handle test data for checkout?', 'Data from Excel/JSON with a DataProvider, unique users created per run, and cleanup after.'],
    ['What challenge did you face and how did you solve it?', 'Answer in STAR form, for example: a flaky cart update fixed by waiting for the cart count to change instead of sleeping.'],
  ],
  'Capstone review': [
    ['How do you review someone else\'s test code?', 'Check readability, no hard waits, locators are stable, assertions are meaningful, no duplication, and tests are independent.'],
    ['What makes a good README for a framework?', 'What it tests, how to set up, how to run (local, CI, specific groups), folder structure and how to add a new test.'],
    ['What would you improve in your framework?', 'More API setup, Docker-based Grid, better reporting history, and migrating flaky tests to more stable locators.'],
  ],
  'Interview preparation': [
    ['What is the difference between Selenium 3 and Selenium 4?', 'Selenium 4 uses the W3C protocol, adds relative locators, new window/tab API, element screenshots, Chrome DevTools access and Selenium Manager.'],
    ['How would you automate a CAPTCHA?', 'You should not. Ask for a test environment where CAPTCHA is disabled or a test key is used, because CAPTCHA exists to block automation.'],
    ['How do you handle SSL certificate errors?', 'Set options.setAcceptInsecureCerts(true) on the browser options.'],
  ],
  'Mock interview and wrap-up': [
    ['Tell me about yourself.', 'Two minutes: background, current stack (Java, Selenium, TestNG, Jenkins), one result with numbers, and why you want this role.'],
    ['What is your biggest achievement in automation?', 'One concrete story with numbers, e.g. built a framework that cut regression from 3 days to 3 hours and caught a payment bug before release.'],
    ['What questions do you have for us?', 'Ask about their framework, CI setup, test pyramid, how QA and developers work together, and expectations for the first 90 days.'],
  ],
};
