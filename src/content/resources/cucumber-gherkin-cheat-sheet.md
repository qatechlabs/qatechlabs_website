---
title: "Cucumber BDD and Gherkin Cheat Sheet"
description: "Gherkin keywords, good vs bad scenarios, step definitions, hooks, tags, data tables and the runner, with Java examples."
type: "Cheat sheet"
access: "free"
topic: "Selenium"
---

## Gherkin keywords

| Keyword | Use |
| --- | --- |
| `Feature` | The capability being described, with a short why |
| `Rule` | A business rule grouping several scenarios |
| `Background` | Steps shared by every scenario in the file |
| `Scenario` / `Example` | One concrete example of behaviour |
| `Scenario Outline` + `Examples` | Same scenario with different data |
| `Given` | Context / starting state |
| `When` | The action |
| `Then` | The observable outcome |
| `And`, `But` | Continue the previous step type |
| `@tag` | Label features or scenarios for selective runs |
| `"""` | Doc string (multi-line text) |
| `\|` | Data table |

## A good feature file

```gherkin
@checkout
Feature: Apply coupon at checkout
  So that customers pay the promised price
  Valid coupons reduce the order total

  Background:
    Given a customer with items worth ₹5,000 in the cart

  @smoke
  Scenario: Valid percentage coupon
    When they apply the coupon "SAVE10"
    Then the order total is ₹4,500

  Scenario Outline: Coupon rules
    When they apply the coupon "<code>"
    Then they see the message "<message>"

    Examples:
      | code     | message                      |
      | EXPIRED1 | This coupon has expired      |
      | FAKE     | This coupon is not valid     |
```

## Good vs bad scenarios

| Bad (imperative, UI-coupled) | Good (declarative, business language) |
| --- | --- |
| Given I open "https://shop.com/login" | Given a registered customer |
| When I type "a@b.com" in "#email" | When they sign in with valid details |
| And I click "#login-btn" | Then they see their order history |
| Then I see "Welcome" in ".header span" | |

Rules of thumb: one behaviour per scenario, 3 to 7 steps, no UI details, written so a product owner can read it.

## Step definitions (Java)

```java
public class CheckoutSteps {
  private final TestContext ctx;
  public CheckoutSteps(TestContext ctx) { this.ctx = ctx; }   // PicoContainer injection

  @Given("a customer with items worth ₹{int} in the cart")
  public void cartWorth(int amount) { ctx.cart().addItemsWorth(amount); }

  @When("they apply the coupon {string}")
  public void applyCoupon(String code) { ctx.checkoutPage().applyCoupon(code); }

  @Then("the order total is ₹{int}")
  public void totalIs(int expected) {
    Assert.assertEquals(ctx.checkoutPage().total(), expected);
  }
}
```

Cucumber expressions: `{int}`, `{float}`, `{string}`, `{word}`, `{}` (anything). Regex also works: `^the total is (\\d+)$`.

## Data tables

```gherkin
Given these users exist
  | name  | role  |
  | Asha  | admin |
  | Ravi  | user  |
```

```java
@Given("these users exist")
public void users(DataTable table) {
  for (Map<String, String> row : table.asMaps()) createUser(row.get("name"), row.get("role"));
}
```

## Hooks

```java
@Before                     public void start(Scenario s) { driver = DriverFactory.create(); }
@Before("@api")             public void apiOnly() { ... }
@After(order = 1)           public void shot(Scenario s) {
  if (s.isFailed()) s.attach(((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES), "image/png", "failure");
}
@After(order = 0)           public void quit() { driver.quit(); }
@BeforeStep / @AfterStep    // around every step
```

## Runner (TestNG)

```java
@CucumberOptions(
  features = "src/test/resources/features",
  glue = {"com.qtl.steps", "com.qtl.hooks"},
  tags = "@smoke and not @wip",
  plugin = {"pretty", "html:target/cucumber.html", "json:target/cucumber.json", "rerun:target/rerun.txt"},
  monochrome = true
)
public class RunnerTest extends AbstractTestNGCucumberTests {
  @Override @DataProvider(parallel = true)
  public Object[][] scenarios() { return super.scenarios(); }
}
```

## Tag expressions

```bash
mvn test -Dcucumber.filter.tags="@smoke"
mvn test -Dcucumber.filter.tags="@checkout and not @slow"
mvn test -Dcucumber.filter.tags="@api or @db"
```

## Common mistakes

- Feature files written after the code by testers alone (that is just automation with extra steps)
- Steps that click buttons instead of describing behaviour
- Huge step libraries with near-duplicate steps
- Static WebDriver shared across scenarios (breaks parallel runs; use DI + ThreadLocal)
- Not tidying `Background`, so every scenario does work it does not need
