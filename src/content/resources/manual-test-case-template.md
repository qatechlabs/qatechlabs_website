---
title: "Test Case and Bug Report Templates"
description: "Copy-ready test case and bug report formats with worked examples, plus the mistakes that get bugs rejected."
type: "Template"
access: "free"
topic: "Manual"
---

## Test case template

| Field | What to write |
| --- | --- |
| Test case ID | Unique and traceable, e.g. `TC_LOGIN_001` |
| Requirement / story ID | e.g. `US-142` |
| Module | e.g. Login |
| Title | What is verified, in one line |
| Priority | High / Medium / Low |
| Preconditions | State needed before step 1 |
| Test data | Exact values used |
| Steps | Numbered, one action per step |
| Expected result | Observable outcome for each step or the final step |
| Actual result | Filled during execution |
| Status | Pass / Fail / Blocked / Not run |
| Executed by / date | Who and when |

## Worked example

| Field | Value |
| --- | --- |
| ID | TC_LOGIN_003 |
| Requirement | US-142: Account locks after 5 failed attempts |
| Title | Account is locked after five consecutive wrong passwords |
| Priority | High |
| Preconditions | Active user `asha@test.com` exists and is not locked |
| Test data | Email `asha@test.com`, wrong password `Wrong@123` |
| Steps | 1. Open the login page. 2. Enter the email and wrong password. 3. Click Sign in. 4. Repeat steps 2 and 3 four more times. 5. Enter the correct password and click Sign in. |
| Expected | After attempt 5 the message "Your account is locked for 30 minutes" is shown. Step 5 is rejected with the same message. |

## Writing good test cases

- One test case verifies one behaviour.
- Anyone in the team should be able to execute it without asking you.
- Expected results must be observable: a message, a value, a URL, a record in the database.
- Avoid "verify it works". Say what "works" looks like.
- Reuse preconditions instead of repeating setup steps.
- Link every case to a requirement so coverage can be traced.

## Bug report template

| Field | What to write |
| --- | --- |
| Bug ID | Auto-generated in Jira |
| Title | Where + what + when, e.g. "Checkout: total ignores coupon when cart has 10+ items" |
| Environment | URL, build/version, browser and OS, device |
| Severity | Impact on the system: Critical / Major / Minor / Trivial |
| Priority | Urgency to fix: P1 to P4 |
| Preconditions | Account type, data, feature flags |
| Steps to reproduce | Numbered, minimal, exact data |
| Expected result | What should happen, with a reference (story, spec) |
| Actual result | What happened, exact error text |
| Attachments | Screenshot, video, console log, network HAR, API response |
| Reproducibility | Always / Intermittent (x of 10 tries) |

## Worked bug example

**Title:** Checkout: coupon SAVE10 not applied when cart has more than 9 items

**Environment:** staging.shop.com, build 4.12.0, Chrome 131 on Windows 11

**Severity / Priority:** Major / P2

**Steps:**
1. Log in as `buyer1@test.com`.
2. Add 10 units of "Blue T-shirt" (₹500 each) to the cart.
3. Go to Checkout and apply coupon `SAVE10`.

**Expected:** Total is ₹4,500 (10% off ₹5,000) as per US-201.

**Actual:** Message "Coupon applied" appears but the total stays ₹5,000. With 9 items the discount works.

**Attachments:** screenshot, network response of `POST /api/cart/coupon` showing `discount: 0`.

## Severity vs priority

| | High priority | Low priority |
| --- | --- | --- |
| **High severity** | Payment fails for all users | Crash in a report used once a year |
| **Low severity** | Company name misspelt on the home page | Tooltip slightly misaligned |

## Why bugs get rejected

- Steps cannot be reproduced because data or environment is missing
- Two problems in one report
- No expected result, or the expected result is an opinion
- Duplicate of an existing bug (search first)
- Tone that blames a person instead of describing behaviour
