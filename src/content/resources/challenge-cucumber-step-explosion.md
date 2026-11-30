---
title: "Challenge: 400 Cucumber steps and nobody can find the right one"
description: "A BDD project has duplicate, ambiguous and UI-heavy steps that business users cannot read. Refactor the feature file and step definitions into living documentation."
type: "Challenge"
access: "free"
topic: "Selenium"
level: "Intermediate"
---

## The problem

Your Cucumber + Java project has grown to 400 step definitions. New testers write new steps instead of reusing old ones, runs fail with `AmbiguousStepDefinitionsException`, and the product owner has stopped reading the feature files. One scenario:

```gherkin
Scenario: Apply coupon
  Given I open the browser and go to "https://shop.test/login"
  And I type "asha@test.com" in the email field
  And I type "Secret123" in the password field
  And I click on the login button
  And I click on the product "Blue Shirt"
  And I click the add to cart button
  And I click on the cart icon
  And I enter "SAVE10" into the coupon textbox
  And I click apply
  Then I should see "₹899" in the total label
```

Steps that already exist elsewhere: `I click on the login button`, `I click login button`, `I press the Login button`, and `I click on "(.*)"`.

## Your task

1. Explain what makes this hard to maintain.
2. Rewrite the scenario in business language.
3. Show the step definitions, reusing a Page Object.

## Hints

- Gherkin describes **behaviour**, not clicks.
- Cucumber Expressions support parameters like `{string}` and `{int}`.

## Solution

**What is wrong.** The scenario is imperative: it lists UI actions, so every UI change breaks the wording, and nobody outside QA can read it. Near-duplicate steps exist because steps are tied to widgets ("login button") instead of intent ("I am logged in"). The catch-all `I click on "(.*)"` regex collides with the more specific steps, causing ambiguity.

**Declarative rewrite.**

```gherkin
Feature: Coupons
  Customers can apply a valid coupon to reduce their cart total.

  Background:
    Given Asha is logged in as a customer

  Scenario: A valid percentage coupon reduces the total
    Given Asha has a "Blue Shirt" priced ₹999 in her cart
    When she applies the coupon "SAVE10"
    Then her cart total is ₹899

  Scenario Outline: Invalid coupons are rejected
    Given Asha has a "Blue Shirt" priced ₹999 in her cart
    When she applies the coupon "<code>"
    Then she sees the coupon error "<message>"
    Examples:
      | code     | message                  |
      | EXPIRED5 | This coupon has expired  |
      | NOPE     | This coupon is not valid |
```

**Step definitions with Cucumber Expressions.**

```java
public class CouponSteps {
    private final CartPage cart;
    private final TestApi api;

    public CouponSteps(World world) { this.cart = world.cartPage(); this.api = world.api(); }

    @Given("{word} is logged in as a customer")
    public void loggedIn(String name) { api.loginAs(name); }          // API login, not UI

    @Given("{word} has a {string} priced ₹{int} in her cart")
    public void cartHas(String name, String product, int price) { api.addToCart(name, product, price); }

    @When("she applies the coupon {string}")
    public void applyCoupon(String code) { cart.open().applyCoupon(code); }

    @Then("her cart total is ₹{int}")
    public void totalIs(int expected) { assertEquals(expected, cart.total()); }

    @Then("she sees the coupon error {string}")
    public void couponError(String msg) { assertEquals(msg, cart.couponError()); }
}
```

**Keep it healthy.** Use dependency injection (PicoContainer) to share state, run `--dry-run` in CI to catch undefined or ambiguous steps, delete catch-all regex steps, and review new steps in pull requests like any other code.

## Interview angle

"What makes a good BDD scenario?" Answer: declarative, one behaviour per scenario, written in business language, with setup done below the UI. Mention that Gherkin is a communication tool first and an automation tool second.
