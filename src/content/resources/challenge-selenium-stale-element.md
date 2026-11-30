---
title: "Challenge: StaleElementReferenceException in a table loop"
description: "A Selenium + Java test that deletes rows from a table crashes after the first row. Understand why elements go stale and fix the loop the right way."
type: "Challenge"
access: "free"
topic: "Selenium"
level: "Beginner"
---

## The problem

You need to delete every user whose status is "Inactive" from an admin table. Your Selenium code:

```java
List<WebElement> rows = driver.findElements(By.cssSelector("#users tbody tr"));
for (WebElement row : rows) {
    String status = row.findElement(By.cssSelector("td.status")).getText();
    if (status.equals("Inactive")) {
        row.findElement(By.cssSelector("button.delete")).click();
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("toast")));
    }
}
```

It deletes the first inactive user, then crashes:

```text
org.openqa.selenium.StaleElementReferenceException:
stale element reference: element is not attached to the page document
```

## Your task

1. Explain what "stale" means here.
2. Fix the loop without wrapping everything in `try/catch` and retrying blindly.

## Hints

- A `WebElement` is a reference to one specific DOM node, not a locator.
- What does the app do to the table after a delete?

## Solution

**Why it fails.** `findElements` returned references to the `<tr>` nodes that existed at that moment. When you delete a user, the app re-renders the table body, so every old `<tr>` node is thrown away and new ones are created. Your list still points at the old, detached nodes. The next call on any of them throws `StaleElementReferenceException`.

**Fix 1: find fresh elements on every pass.**

```java
By inactiveDelete = By.xpath(
    "//table[@id='users']//tr[td[@class='status' and normalize-space()='Inactive']]//button[contains(@class,'delete')]");

while (!driver.findElements(inactiveDelete).isEmpty()) {
    WebElement button = driver.findElements(inactiveDelete).get(0);
    button.click();
    wait.until(ExpectedConditions.stalenessOf(button));   // old table is gone
    wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id("toast")));
}
```

What changed:

- We keep a **locator** (`By`), not a list of elements, and look elements up again after every change.
- The XPath finds the delete button of an inactive row directly, so there is no inner loop.
- `stalenessOf(button)` waits until the old DOM is replaced before looking again, which avoids clicking a row that is about to disappear.

**Fix 2, often better: do the setup through the API.** If the test is about something else and just needs "no inactive users", delete them with an API call or a database script in `@BeforeMethod`. UI loops like this are slow and fragile.

## Interview angle

Interviewers ask, "What is StaleElementReferenceException and how do you handle it?" A strong answer: it happens when the DOM node your reference points to is removed or replaced; handle it by re-locating elements after the page changes (use `By` locators in Page Objects, not cached `WebElement`s), waiting for `stalenessOf` after actions that re-render, and avoiding blanket retry wrappers that hide real bugs.
