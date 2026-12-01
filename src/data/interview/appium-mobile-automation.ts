/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'Mobile testing landscape': [
    ['Native vs hybrid vs mobile web apps?', 'Native apps are built for the platform (Kotlin, Swift). Hybrid apps wrap web content in a native shell (webviews). Mobile web runs in the phone browser.'],
    ['What is different about mobile testing?', 'Many devices and OS versions, gestures, interruptions, permissions, network changes, battery and app store releases.'],
    ['Android vs iOS automation differences?', 'Android uses UiAutomator2 and is easier to set up on any OS. iOS uses XCUITest, needs a Mac and Xcode, and has stricter signing.'],
  ],
  'Appium architecture': [
    ['Explain Appium 2 architecture.', 'Your test (client) sends W3C WebDriver commands over HTTP to the Appium server, which passes them to a platform driver (UiAutomator2 or XCUITest) that controls the device.'],
    ['What changed in Appium 2?', 'Drivers and plugins are installed separately (appium driver install uiautomator2), the base path is / instead of /wd/hub, and it follows W3C strictly.'],
    ['Why can Appium test apps without changing them?', 'It uses the platform\'s own automation frameworks, so you do not need to recompile the app or add an SDK.'],
  ],
  'Environment setup (1)': [
    ['What is ADB used for?', 'Android Debug Bridge talks to devices: list them, install apps, read logs, run shell commands and find the current activity.'],
    ['How do you find appPackage and appActivity?', 'Open the app and run adb shell dumpsys window | grep mCurrentFocus, or use the Appium Inspector or apkanalyzer.'],
    ['What does appium-doctor check?', 'That Java, Android SDK paths, environment variables and tools are set up correctly.'],
  ],
  'Environment setup (2)': [
    ['Emulator vs real device testing?', 'Emulators are free and fast for development. Real devices show true performance, hardware, network and OEM behaviour. Use both.'],
    ['How do you connect a real Android device?', 'Enable developer options and USB debugging, connect it, accept the RSA prompt and check it appears in adb devices.'],
    ['Why might a session fail to start?', 'Wrong capabilities, the driver not installed, device not visible to adb, port conflicts, or app path errors.'],
  ],
  'Capabilities and first session': [
    ['What are capabilities?', 'Key-value settings sent when starting a session: platformName, automationName, deviceName or udid, app or appPackage/appActivity, and options like noReset.'],
    ['noReset vs fullReset?', 'noReset keeps app data between sessions. fullReset uninstalls and reinstalls the app for a clean state.'],
    ['How do you start an Android session in Java?', 'Create UiAutomator2Options with capabilities and pass them with the server URL to new AndroidDriver(url, options).'],
  ],
  'Appium Inspector': [
    ['How do you inspect elements in a mobile app?', 'Start a session in Appium Inspector, then select elements on the screenshot to see their attributes and suggested locators.'],
    ['What attributes are useful for locators?', 'content-desc (accessibility id), resource-id, text and class.'],
    ['What if an element has no id?', 'Ask developers to add an accessibility id or resource-id; meanwhile use UiAutomator selectors or a careful XPath.'],
  ],
  'Mobile locators': [
    ['Which locator is best for mobile and why?', 'Accessibility id: it is stable, fast, works on both Android and iOS, and also helps accessibility.'],
    ['Why is XPath slow on mobile?', 'Appium must build the full XML of the screen for each lookup, which is expensive on devices.'],
    ['What is a UiAutomator selector?', 'An Android-specific locator like new UiSelector().text("Login"), also used for scrolling to elements.'],
  ],
  'Basic actions': [
    ['How do you hide the keyboard?', 'driver.hideKeyboard(), or tap outside the field, or press back on Android.'],
    ['How do you read text from an element?', 'element.getText(); for some fields use getAttribute("text") or "content-desc".'],
    ['How do you check an element is enabled?', 'element.isEnabled(), plus isDisplayed() for visibility.'],
  ],
  'Waits and synchronisation': [
    ['How do you handle slow-loading screens?', 'Explicit waits with WebDriverWait and ExpectedConditions (visibility, clickability), never fixed sleeps.'],
    ['Should you use implicit waits in Appium?', 'Prefer explicit waits. Implicit waits slow down negative checks and mix badly with explicit ones.'],
    ['How do you wait for a loader to go away?', 'ExpectedConditions.invisibilityOfElementLocated(loaderLocator).'],
  ],
  'Gestures (1)': [
    ['How do you scroll to an element?', 'On Android, UiScrollable with scrollIntoView(new UiSelector().text("...")). Generally, W3C swipe actions in a loop until the element is found.'],
    ['What are W3C actions?', 'The standard way to perform pointer gestures: a PointerInput finger with move, down, pause, move and up steps in a Sequence.'],
    ['Why did TouchAction stop working?', 'It was deprecated and removed in newer Appium Java clients; W3C actions or mobile: gesture commands replace it.'],
  ],
  'Gestures (2)': [
    ['How do you automate a long press?', 'W3C actions with a pointer down, a pause of about a second, then up; or the mobile: longClickGesture command.'],
    ['How do you do pinch and zoom?', 'Two finger inputs moving in opposite directions in one W3C action, or mobile: pinchOpenGesture on Android.'],
    ['Why build a gestures helper class?', 'Gesture code is long; one tested utility keeps page objects readable and consistent.'],
  ],
  'Device features': [
    ['How do you handle app permission pop-ups?', 'Set autoGrantPermissions on Android, or locate and tap Allow; on iOS use autoAcceptAlerts or handle the alert.'],
    ['How do you rotate the device?', 'driver.rotate(ScreenOrientation.LANDSCAPE) and check the layout adapts.'],
    ['How do you test airplane mode or no network?', 'Toggle connectivity with driver.setConnection or adb commands, then verify offline messages and retry behaviour.'],
  ],
  'Hybrid apps': [
    ['How do you test a webview inside an app?', 'List contexts with getContextHandles(), switch to the WEBVIEW context, use web locators, then switch back to NATIVE_APP.'],
    ['Why might the webview context not appear?', 'The app must enable webview debugging, and Appium needs a matching Chromedriver.'],
    ['Native vs webview locators?', 'Native uses accessibility id, resource-id and UiAutomator; webview uses CSS and XPath like Selenium.'],
  ],
  'Mobile web': [
    ['How do you automate mobile Chrome?', 'Set browserName to Chrome instead of an app, then use web locators as with Selenium.'],
    ['Mobile web vs responsive testing on desktop?', 'Desktop emulation checks layout; real mobile browsers add touch, keyboard, performance and browser quirks.'],
    ['What do you check on a mobile website?', 'Layout at different sizes, touch targets, keyboard behaviour, performance on slow networks and orientation changes.'],
  ],
  'App lifecycle': [
    ['How do you test deep links?', 'Open the link with driver.get or mobile: deepLink and check the app opens the right screen with the right data.'],
    ['How do you send the app to the background?', 'driver.runAppInBackground(Duration.ofSeconds(5)) and check state is kept on return.'],
    ['How do you reinstall or reset an app in a test?', 'removeApp and installApp, or terminateApp and activateApp, or capabilities like fullReset.'],
  ],
  'iOS overview': [
    ['What is different about iOS automation?', 'It needs macOS and Xcode, uses the XCUITest driver and WebDriverAgent, and real devices need signing with a provisioning profile.'],
    ['What is WebDriverAgent?', 'An app Appium installs on the iOS device or simulator to drive it through XCUITest.'],
    ['iOS locator options?', 'Accessibility id, iOS predicate strings and class chains, which are much faster than XPath.'],
  ],
  'TestNG for mobile': [
    ['How do you run the same tests on 2 devices?', 'Pass device details as TestNG parameters per <test> in testng.xml and run them in parallel.'],
    ['Where do you start and quit the driver?', 'In @BeforeMethod/@AfterMethod or @BeforeClass/@AfterClass in a base class, depending on how much isolation you need.'],
    ['How do you take screenshots on failure?', 'An ITestListener that calls getScreenshotAs in onTestFailure and attaches it to the report.'],
  ],
  'Page Object Model for mobile': [
    ['How do you share tests across Android and iOS?', 'Screen objects with @AndroidFindBy and @iOSXCUITFindBy on the same field, so tests call the same methods on both platforms.'],
    ['What is AppiumFieldDecorator?', 'It initialises Appium PageFactory annotations for the current platform: PageFactory.initElements(new AppiumFieldDecorator(driver), this).'],
    ['What goes in a mobile BasePage?', 'Common waits, gestures, keyboard handling and screenshot helpers.'],
  ],
  'Driver factory and config': [
    ['How do you manage capabilities per device?', 'Keep device profiles in JSON or properties, choose one with a system property, and build options in a driver factory.'],
    ['Why use ThreadLocal for the driver?', 'So each parallel thread has its own driver and tests do not interfere.'],
    ['How do you start the Appium server from code?', 'AppiumServiceBuilder with a port and log file, started before the suite and stopped after.'],
  ],
  'Data-driven tests': [
    ['How do you feed data into mobile tests?', 'A TestNG DataProvider reading Excel (Apache POI) or JSON (Jackson).'],
    ['How do you keep data independent across devices?', 'Generate unique data per run and per device, and clean up via API.'],
    ['What test data is mobile-specific?', 'Locales, time zones, permissions states and device settings like dark mode or font size.'],
  ],
  'Reports and screenshots': [
    ['What do you capture on a mobile failure?', 'Screenshot, screen recording, device logs (logcat), the page source and device details.'],
    ['How do you record the screen?', 'startRecordingScreen() before the test and stopRecordingScreen() after, saving the Base64 video on failure.'],
    ['Why include device details in reports?', 'Many mobile bugs depend on OS version, model or screen size.'],
  ],
  'Parallel runs': [
    ['What do you change to run devices in parallel?', 'A separate udid, systemPort (Android) or wdaLocalPort (iOS) per device, ThreadLocal drivers and parallel TestNG config.'],
    ['One Appium server or many?', 'One server can handle several sessions if ports differ; separate servers per device isolate logs and failures.'],
    ['What limits parallel mobile runs?', 'Number of devices, machine resources for emulators, and shared test data.'],
  ],
  'Framework review': [
    ['Explain your mobile framework.', 'Java, Appium 2, TestNG, POM with platform annotations, driver factory with device profiles, ThreadLocal, data-driven, Extent/Allure with screenshots and videos, Jenkins and a device cloud.'],
    ['What design patterns did you use?', 'Page Object, Factory for drivers, Singleton for config, Builder for test data.'],
    ['How do you keep mobile tests fast?', 'Deep links to jump to screens, API data setup, accessibility id locators and parallel devices.'],
  ],
  'Cloud device farms': [
    ['Why use a device cloud?', 'Access to many real devices and OS versions without buying them, plus parallel runs, videos and logs.'],
    ['How do you run on BrowserStack?', 'Upload the app, set the remote hub URL and cloud capabilities (device, OS version, app id) and run as usual.'],
    ['Cloud vs in-house devices?', 'Cloud gives breadth and less maintenance; in-house is cheaper long-term for a few key devices and keeps data private.'],
  ],
  'CI with Jenkins': [
    ['How do you run Appium in CI?', 'A Jenkins agent with emulators (or a device cloud), start the Appium server, run mvn test with device parameters, publish reports.'],
    ['How do you run emulators in CI?', 'Headless emulators with hardware acceleration on the agent, booted and waited for before tests start.'],
    ['What do you do when CI mobile tests fail but local ones pass?', 'Check device and OS differences, timing, animations, app build and environment, using logs and recordings.'],
  ],
  'API + mobile': [
    ['Why mix API calls into mobile tests?', 'Setting up data through APIs is faster and more reliable than tapping through screens, so tests focus on the feature.'],
    ['How do you verify a mobile action in the backend?', 'After the action, call the API or query the database and assert the stored data.'],
    ['Give an example.', 'Create a user with 3 orders via API, log in on the app and check order history shows those 3.'],
  ],
  'Flaky mobile tests': [
    ['Why are mobile tests flakier than web?', 'Device speed differences, animations, pop-ups, network changes and slower element lookups.'],
    ['How do you reduce flakiness?', 'Disable animations, use explicit waits and stable locators, control test data and isolate tests.'],
    ['Should you retry failed mobile tests?', 'A single retry can be a safety net, but each flaky test needs its cause found and fixed.'],
  ],
  'Mobile non-functional checks': [
    ['How do you test an app on a poor network?', 'Throttle with network profiles or emulator settings, check loaders, timeouts, retries and offline messages.'],
    ['How do you test interruptions?', 'Simulate a call, SMS or notification during key flows and check the app resumes correctly.'],
    ['What else is non-functional on mobile?', 'Battery and memory use, app size, startup time, and accessibility like font scaling.'],
  ],
  'Capstone build (1)': [
    ['How did you choose what to automate?', 'Core revenue flows first: login, search, cart, checkout; then stable regression cases.'],
    ['How did you structure the capstone?', 'Screens as page objects, tests by feature, device profiles, data files, and a gestures utility.'],
    ['What was the hardest screen to automate?', 'STAR answer, e.g. an infinite-scroll list handled with a scroll-until-found helper.'],
  ],
  'Capstone build (2)': [
    ['Hardest problem in your capstone?', 'STAR answer with numbers, e.g. a webview payment page fixed by switching context and waiting for the webview to load.'],
    ['How did you run it in parallel?', 'Two devices with separate ports and udids, ThreadLocal drivers and TestNG parallel tests.'],
    ['How long does your suite take?', 'Know the number, e.g. 40 tests in 12 minutes on two devices.'],
  ],
  'Capstone review': [
    ['What would you improve next?', 'More API setup, iOS coverage, cloud runs on more devices and better flaky-test tracking.'],
    ['How do you review mobile test code?', 'Stable locators, no sleeps, gestures in helpers, independent tests and clear assertions.'],
    ['What belongs in the README?', 'Setup (SDK, Appium, drivers), device config, how to run locally and in CI, and the folder structure.'],
  ],
  'Mock interview': [
    ['Tell me about yourself (mobile SDET).', 'Two minutes: background, Appium/Java stack, your framework, one result with numbers and why this role.'],
    ['How would you test a food delivery app?', 'Login, location, search, menu, cart, payment, order tracking, notifications, poor network, interruptions, permissions and accessibility.'],
    ['What questions do you have for us?', 'Ask which devices and OS versions they support, whether they use a device cloud, and how mobile tests run in CI.'],
  ],
};
