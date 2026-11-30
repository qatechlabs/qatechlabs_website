---
title: "Test Plan Template (with a filled example)"
description: "A one-release test plan you can copy: scope, approach, environments, entry and exit criteria, risks and schedule, plus a filled example."
type: "Template"
access: "free"
topic: "Manual"
---

## How to use this template

Keep it short. A test plan exists so everyone agrees on what will be tested, how, by whom and when testing is done. Two to four pages is enough for most releases. Replace the example text in each section.

## 1. Introduction

**Product / release:** ShopEasy web app, release 4.12 (coupons and wallet)
**Prepared by / date:** QA lead, 1 Dec 2026
**References:** PRD v3, user stories US-190 to US-214, API spec v2.4

## 2. Scope

**In scope**
- Coupon creation by admin, coupon application at checkout
- Wallet top-up via Razorpay and wallet payment at checkout
- Order history showing discounts and wallet usage
- Regression of login, cart, checkout, payments

**Out of scope**
- Mobile apps (separate plan), loyalty points (not in this release)
- Load testing beyond 200 concurrent users

## 3. Test approach

| Type | What | How |
| --- | --- | --- |
| Functional | All in-scope stories | Manual test cases + exploratory sessions |
| API | Coupon and wallet endpoints | Postman collection, Rest Assured suite in CI |
| UI automation | Checkout regression | Playwright suite, nightly + on each PR |
| Database | Discount and wallet balances | SQL checks after each transaction type |
| Compatibility | Chrome, Edge, Firefox, Safari; 1 Android, 1 iPhone | Manual smoke on each |
| Performance | Checkout API at 200 users | k6 script, p95 under 800 ms |
| Security | Coupon abuse, IDOR on orders, payment tampering | Checklist + Burp spot checks |
| Accessibility | Checkout flow | axe scan + keyboard-only pass |

## 4. Environments and data

- QA: qa.shopeasy.test (build from `release/4.12`), Razorpay test mode
- Test users: 5 customers, 1 admin; wallet balances seeded via SQL script `seed_412.sql`
- Coupons: valid, expired, max-usage-reached, min-cart-value

## 5. Entry criteria

- Stories are code complete and deployed to QA
- Unit tests pass in CI, build deploys without manual fixes
- Test data seeded, payment test keys configured

## 6. Exit criteria

- 100% of planned test cases executed; 95% passed
- No open Critical or Major bugs; Minor bugs reviewed and accepted by the product owner
- Automation regression green on the release build
- Performance target met

## 7. Deliverables

Test cases (TestRail), bug reports (Jira), daily status in Slack, test summary report at sign-off, automation report links.

## 8. Roles

| Role | Name | Responsibility |
| --- | --- | --- |
| QA lead | | Plan, coordination, sign-off |
| QA engineers | | Execution, bug reports, automation |
| Developer contact | | Fixes, environment issues |
| Product owner | | Acceptance, bug priority |

## 9. Schedule

| Activity | Dates |
| --- | --- |
| Test design and data setup | 1 to 3 Dec |
| Functional and API testing | 4 to 9 Dec |
| Regression and compatibility | 10 to 11 Dec |
| Bug fix verification and sign-off | 12 Dec |

## 10. Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Payment sandbox outages | Blocks wallet testing | Mock payment responses for UI tests, test real flow when up |
| Late stories | Less test time | Prioritise by risk, test coupon rules first |
| Shared QA environment | Data clashes | Unique test data per tester (`qa+name` emails) |

## 11. Suspension and resumption

Suspend testing if login or checkout is broken for all users, or the environment is down for more than 2 hours. Resume after a fixed build passes smoke tests.

## 12. Approvals

QA lead, engineering manager, product owner: name, date, signature or comment in Jira.
