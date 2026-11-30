---
title: "Selenium WebDriver with Java Cheat Sheet"
description: "Driver setup, locators, waits, alerts, frames, windows, Actions, JavaScriptExecutor and screenshots in one place."
type: "Cheat sheet"
access: "free"
topic: "Selenium"
---

## Maven dependency

```xml
<dependency>
  <groupId>org.seleniumhq.selenium</groupId>
  <artifactId>selenium-java</artifactId>
  <version>4.x.x</version>
</dependency>
```

Selenium 4.6+ ships Selenium Manager, so you do not need to download drivers by hand.

## Start and stop

```java
WebDriver driver = new ChromeDriver();          // new FirefoxDriver(), new EdgeDriver()
driver.manage().window().maximize();
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));
driver.get("https://example.com");
driver.navigate().back(); driver.navigate().forward(); driver.navigate().refresh();
String title = driver.getTitle(); String url = driver.getCurrentUrl();
driver.quit();   // closes all windows and ends the session (close() closes one window)

ChromeOptions opts = new ChromeOptions();
opts.addArguments("--headless=new", "--window-size=1920,1080");
WebDriver headless = new ChromeDriver(opts);
```

## Locators

```java
driver.findElement(By.id("email"));
driver.findElement(By.name("password"));
driver.findElement(By.className("btn-primary"));
driver.findElement(By.linkText("Forgot password?"));
driver.findElement(By.partialLinkText("Forgot"));
driver.findElement(By.cssSelector("button[type='submit']"));
driver.findElement(By.xpath("//button[text()='Sign in']"));
List<WebElement> rows = driver.findElements(By.cssSelector("table tr"));
// Selenium 4 relative locators
driver.findElement(RelativeLocator.with(By.tagName("input")).below(By.id("email")));
```

## Element actions

```java
WebElement el = driver.findElement(By.id("email"));
el.sendKeys("qa@test.com"); el.clear(); el.click(); el.submit();
el.getText(); el.getAttribute("value"); el.getCssValue("color");
el.isDisplayed(); el.isEnabled(); el.isSelected();

Select country = new Select(driver.findElement(By.id("country")));
country.selectByVisibleText("India"); country.selectByValue("IN"); country.selectByIndex(2);
country.getFirstSelectedOption().getText();
```

## Waits

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("toast")));
wait.until(ExpectedConditions.elementToBeClickable(By.id("save"))).click();
wait.until(ExpectedConditions.textToBePresentInElementLocated(By.id("status"), "Done"));
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(".spinner")));

Wait<WebDriver> fluent = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(20))
    .pollingEvery(Duration.ofMillis(500))
    .ignoring(NoSuchElementException.class);
```

Do not mix implicit and explicit waits in the same framework; it causes unpredictable timeouts. Prefer explicit waits. Never use `Thread.sleep` as a fix.

## Alerts, frames, windows

```java
Alert alert = driver.switchTo().alert(); alert.getText(); alert.accept(); alert.dismiss(); alert.sendKeys("hi");

driver.switchTo().frame("frameName");    // or index, or WebElement
driver.switchTo().defaultContent();       // back to the main page
driver.switchTo().parentFrame();

String parent = driver.getWindowHandle();
for (String h : driver.getWindowHandles()) if (!h.equals(parent)) driver.switchTo().window(h);
driver.switchTo().newWindow(WindowType.TAB);
driver.switchTo().window(parent);
```

## Actions class

```java
Actions a = new Actions(driver);
a.moveToElement(menu).perform();                       // hover
a.contextClick(el).perform();                          // right click
a.doubleClick(el).perform();
a.dragAndDrop(source, target).perform();
a.keyDown(Keys.CONTROL).sendKeys("a").keyUp(Keys.CONTROL).perform();
a.scrollToElement(footer).perform();
```

## JavaScriptExecutor

```java
JavascriptExecutor js = (JavascriptExecutor) driver;
js.executeScript("arguments[0].click();", el);
js.executeScript("arguments[0].scrollIntoView(true);", el);
js.executeScript("window.scrollTo(0, document.body.scrollHeight)");
String readyState = (String) js.executeScript("return document.readyState");
```

## Screenshots and files

```java
File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
Files.copy(src.toPath(), Paths.get("screenshots/login.png"), StandardCopyOption.REPLACE_EXISTING);
File elShot = el.getScreenshotAs(OutputType.FILE);      // element only

driver.findElement(By.id("upload")).sendKeys("C:\\data\\resume.pdf");   // file upload
```

## Web tables

```java
List<WebElement> rows = driver.findElements(By.xpath("//table[@id='users']/tbody/tr"));
for (WebElement row : rows) {
  List<WebElement> cells = row.findElements(By.tagName("td"));
  if (cells.get(1).getText().equals("Asha")) cells.get(3).findElement(By.tagName("button")).click();
}
```

## Common exceptions and fixes

| Exception | Usual cause | Fix |
| --- | --- | --- |
| NoSuchElementException | Wrong locator or not loaded yet | Check locator, use explicit wait |
| StaleElementReferenceException | DOM re-rendered after you found it | Find the element again just before use |
| ElementClickInterceptedException | Overlay, spinner or sticky header on top | Wait for overlay to disappear, scroll |
| ElementNotInteractableException | Hidden or disabled element | Wait for visibility or enabled state |
| TimeoutException | Condition never met | Check condition, environment speed |
| NoSuchFrameException / NoSuchWindowException | Wrong context | Switch to the right frame or window |
