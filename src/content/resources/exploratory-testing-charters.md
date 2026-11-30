---
title: "Exploratory Testing: Charters, Heuristics and Session Notes"
description: "Run focused exploratory sessions: a charter template, 12 ready-made charters, test heuristics and a session report format."
type: "Guide"
access: "free"
topic: "Manual"
---

## What exploratory testing is

Simultaneous learning, test design and execution. You are not clicking around randomly; you have a mission (the charter), a time box (usually 60 to 90 minutes) and you take notes so the session is reviewable.

## Charter template

> **Explore** (target: a feature, screen or API)
> **with** (resources: data, tools, personas, conditions)
> **to discover** (information: risks, bugs, behaviour)

Example: *Explore the checkout coupon field with expired, stacked and case-variant codes to discover pricing errors.*

## 12 charters you can run today

1. Explore sign-up with unusual names, emails and phone formats to discover validation gaps.
2. Explore the cart with two browser tabs open to discover stale-data and race-condition bugs.
3. Explore search with typos, special characters and very long queries to discover crashes and poor results.
4. Explore the payment flow with network drops and page refreshes to discover double charges or lost orders.
5. Explore user roles by switching accounts mid-flow to discover permission leaks.
6. Explore forms using only the keyboard to discover accessibility problems.
7. Explore the app at 320 px and 1920 px widths to discover layout breaks.
8. Explore date fields across time zones, leap years and month ends to discover calculation bugs.
9. Explore file upload with huge, empty, renamed and malicious-looking files to discover handling gaps.
10. Explore notifications by triggering many events quickly to discover duplicates and ordering issues.
11. Explore back, forward and deep links to discover broken state and security gaps.
12. Explore error messages by causing failures on purpose to discover unclear or leaky messages.

## Heuristics to generate ideas

| Heuristic | Prompts |
| --- | --- |
| **CRUD** | Create, read, update, delete every object. What about bulk actions? |
| **Goldilocks** | Too small, too big, just right for every input |
| **Zero, one, many** | Empty list, one item, thousands |
| **Interruptions** | Refresh, back button, lose network, close the tab, session expiry |
| **Follow the data** | Where is it saved, shown, exported, emailed? Is it the same everywhere? |
| **Personas** | New user, power user, admin, attacker, impatient user, user with a screen reader |
| **Configurations** | Browsers, devices, languages, time zones, feature flags |
| **Never and always** | What must never happen (double charge)? What must always happen (receipt)? |
| **SFDIPOT** | Structure, Function, Data, Interfaces, Platform, Operations, Time |

## What to note during a session

- Timestamps for anything interesting
- Bugs (with steps while fresh), questions for the team, ideas for new charters
- Test data used
- Areas you did not get to

## Session report template

| Field | Example |
| --- | --- |
| Charter | Explore coupon field with invalid codes to discover pricing errors |
| Tester / date / duration | Asha, 4 Dec, 75 min |
| Time split | Testing 60%, bug investigation 30%, setup 10% |
| Bugs found | JIRA-410 coupon accepts lowercase expired code; JIRA-411 total flickers |
| Issues / questions | Should coupons stack with wallet cashback? |
| Coverage notes | Covered web checkout; mobile web not covered |
| New charters | Explore coupon usage limits under parallel checkouts |

## Debrief questions (5 minutes with the lead)

- What did you test, and what did you not?
- What did you find, and how bad is it?
- What got in your way?
- What should we explore next?
