---
title: "TestNG Cheat Sheet"
description: "Annotations and run order, assertions, groups, priorities, DataProvider, parallel runs, listeners and retry."
type: "Cheat sheet"
access: "free"
topic: "Selenium"
---

## Annotations and execution order

| Order | Annotation | Runs |
| --- | --- | --- |
| 1 | `@BeforeSuite` | Once before everything in the suite |
| 2 | `@BeforeTest` | Before each `<test>` tag in testng.xml |
| 3 | `@BeforeClass` | Once before the first test method in the class |
| 4 | `@BeforeMethod` | Before every `@Test` method |
| 5 | `@Test` | The test |
| 6 | `@AfterMethod` | After every `@Test` method |
| 7 | `@AfterClass` | After all tests in the class |
| 8 | `@AfterTest` | After each `<test>` tag |
| 9 | `@AfterSuite` | Once at the very end |

`@BeforeGroups` / `@AfterGroups` run around a named group.

## @Test attributes

```java
@Test(priority = 1, description = "Valid login")
@Test(groups = {"smoke", "regression"})
@Test(dependsOnMethods = "login")
@Test(enabled = false)
@Test(invocationCount = 3, threadPoolSize = 3)
@Test(timeOut = 5000)
@Test(expectedExceptions = IllegalArgumentException.class)
@Test(dataProvider = "users")
```

## Assertions

```java
Assert.assertEquals(actual, expected, "Title mismatch");
Assert.assertTrue(condition, "Button should be enabled");
Assert.assertFalse(condition);
Assert.assertNotNull(obj);
Assert.fail("Should not reach here");

SoftAssert soft = new SoftAssert();
soft.assertEquals(price, "₹500");
soft.assertTrue(addToCart.isDisplayed());
soft.assertAll();   // REQUIRED, otherwise soft failures are ignored
```

Hard assert stops the test at the first failure. Soft assert collects failures and reports them at `assertAll()`.

## DataProvider

```java
@DataProvider(name = "users")
public Object[][] users() {
  return new Object[][] {
    {"admin@test.com", "Admin@123", true},
    {"wrong@test.com", "nope", false},
  };
}

@Test(dataProvider = "users")
public void login(String email, String pass, boolean shouldPass) { ... }

@DataProvider(name = "users", parallel = true)   // run rows in parallel
```

## Parameters from testng.xml

```java
@Parameters({"browser", "env"})
@BeforeMethod
public void setUp(@Optional("chrome") String browser, String env) { ... }
```

## testng.xml

```xml
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="Regression" parallel="tests" thread-count="2">
  <listeners>
    <listener class-name="com.qtl.listeners.TestListener"/>
  </listeners>
  <test name="Chrome">
    <parameter name="browser" value="chrome"/>
    <groups><run><include name="smoke"/></run></groups>
    <classes>
      <class name="com.qtl.tests.LoginTest"/>
      <class name="com.qtl.tests.CartTest">
        <methods><exclude name="slowTest"/></methods>
      </class>
    </classes>
  </test>
  <test name="Firefox">
    <parameter name="browser" value="firefox"/>
    <packages><package name="com.qtl.tests.*"/></packages>
  </test>
</suite>
```

`parallel` can be `methods`, `classes`, `tests` or `instances`. With parallel runs, keep the WebDriver in a `ThreadLocal<WebDriver>`.

## Listeners

```java
public class TestListener implements ITestListener {
  public void onTestFailure(ITestResult result) {
    // take screenshot, attach to report
  }
}
```

Others: `ISuiteListener`, `IInvokedMethodListener`, `IReporter`, `IAnnotationTransformer` (useful to attach a retry analyzer to every test).

## Retry failed tests

```java
public class Retry implements IRetryAnalyzer {
  private int count = 0;
  public boolean retry(ITestResult r) { return count++ < 1; }
}
@Test(retryAnalyzer = Retry.class)
```

Use retries to collect evidence about flaky tests, not to hide them.

## Run from Maven

```bash
mvn test                                   # uses surefire config
mvn test -DsuiteXmlFile=testng.xml
mvn test -Dgroups=smoke
mvn test -Dtest=LoginTest#validLogin
```

TestNG writes `test-output/` with `index.html` and `emailable-report.html`.
