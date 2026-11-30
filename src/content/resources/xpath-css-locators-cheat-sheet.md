---
title: "XPath and CSS Selector Cheat Sheet"
description: "Write locators that survive UI changes: syntax, axes, functions, side-by-side XPath vs CSS, and how to pick the right one."
type: "Cheat sheet"
access: "free"
topic: "Selenium"
---

## Pick locators in this order

1. Unique, stable ID or `data-testid`
2. Accessible role and name (Playwright `getByRole`) or `name` attribute
3. Short CSS selector on stable attributes
4. Relative XPath when you need text or to walk up the DOM
5. Never absolute XPath like `/html/body/div[2]/div[1]/form/input[3]`

## CSS selectors

| Goal | CSS |
| --- | --- |
| By id | `#email` |
| By class | `.btn.primary` |
| By attribute | `input[name='email']` |
| Attribute starts / ends / contains | `[id^='user_']`, `[id$='_name']`, `[class*='error']` |
| Direct child | `form > button` |
| Any descendant | `form button` |
| Next sibling / any later sibling | `label + input`, `h2 ~ p` |
| Nth child | `tr:nth-child(2)`, `li:first-child`, `li:last-child` |
| Not | `button:not([disabled])` |
| Checked / enabled | `input:checked`, `input:enabled` |

## XPath basics

| Goal | XPath |
| --- | --- |
| Any element by attribute | `//input[@name='email']` |
| Exact text | `//button[text()='Sign in']` |
| Contains text | `//a[contains(text(),'Forgot')]` |
| Normalised text | `//span[normalize-space()='Total']` |
| Contains attribute | `//div[contains(@class,'alert')]` |
| Starts with | `//input[starts-with(@id,'user_')]` |
| AND / OR | `//input[@type='text' and @name='q']` |
| Index (1-based) | `(//div[@class='card'])[3]` |
| Last | `(//li)[last()]` |
| Any element | `//*[@data-testid='cart']` |

## XPath axes

| Axis | Example | Meaning |
| --- | --- | --- |
| parent | `//span[text()='Asha']/parent::td` | One level up |
| ancestor | `//button[@id='x']/ancestor::form` | Any level up |
| following-sibling | `//td[text()='Asha']/following-sibling::td[2]` | Cells after it in the row |
| preceding-sibling | `//label[text()='City']/preceding-sibling::input` | Before it |
| child | `//ul[@id='menu']/child::li` | Direct children |
| descendant | `//table/descendant::button` | Any level down |
| following | `//h2[text()='Billing']/following::input[1]` | First input after the heading |

## Real-world patterns

```text
# Edit button in the row that contains "Asha"
//tr[td[normalize-space()='Asha']]//button[text()='Edit']

# Input next to its label
//label[normalize-space()='Email']/following-sibling::input
//label[normalize-space()='Email']/../input

# Price of a product card by product name
//div[contains(@class,'card')][.//h3[text()='Blue T-shirt']]//span[@class='price']

# Checkbox in a dynamic table where column order can change
//tr[td[text()='INV-1042']]/td[count(//th[text()='Select']/preceding-sibling::th)+1]/input
```

## XPath vs CSS

| | CSS | XPath |
| --- | --- | --- |
| Speed | Slightly faster | Fast enough |
| Find by visible text | No | Yes |
| Go to parent or ancestor | No (except `:has()` in modern browsers) | Yes |
| Readability | Shorter | Longer, more powerful |
| Index base | 1 (`nth-child`) | 1 |

## Testing a locator in the browser

- Chrome DevTools, Elements panel, press Ctrl+F (Cmd+F) and type the CSS or XPath.
- Console: `$$('css')` for CSS and `$x("//xpath")` for XPath.
- Make sure it matches exactly **one** element (or the count you expect).

## Smells

- Generated classes like `.css-1x9k3ab` or IDs with numbers that change per build
- Long chains of `div/div/div`
- Index-based locators on lists that can reorder
- Text locators on content that changes with language or marketing copy
