---
title: "Agile and Scrum for Testers Cheat Sheet"
description: "Roles, ceremonies, artefacts, what QA does in each, writing acceptance criteria, estimation and the test pyramid."
type: "Cheat sheet"
access: "free"
topic: "Manual"
---

## Scrum in one table

| Item | What it is | What QA does |
| --- | --- | --- |
| Product owner | Owns the backlog and priorities | Clarify acceptance criteria, agree on bug priority |
| Scrum master | Coaches the process, removes blockers | Raise blockers like broken environments |
| Developers (incl. QA) | Build and test the increment | Test early, automate, pair with devs |
| Product backlog | Ordered list of work | Add bugs and test debt, flag risky stories |
| Sprint backlog | Work picked for this sprint | Add testing tasks to each story |
| Increment | Usable, done product at sprint end | Confirm it meets the definition of done |

## Ceremonies and the tester's job

| Ceremony | When | QA contribution |
| --- | --- | --- |
| Backlog refinement | Mid-sprint, for future stories | Ask "how will we test this?", find gaps, suggest acceptance criteria |
| Sprint planning | Start of sprint | Estimate test effort, flag dependencies (data, environments) |
| Daily stand-up | Every day, 15 min | What you tested, bugs that block, what you need |
| Sprint review | End of sprint | Demo tested features, share quality status |
| Retrospective | After review | Improve process: flaky tests, late handovers, unclear stories |

## Writing acceptance criteria

User story: *As a shopper, I want to apply a coupon at checkout, so that I pay less.*

Acceptance criteria (Given/When/Then):

- Given a valid coupon, when I apply it, then the discount appears and the total updates.
- Given an expired coupon, when I apply it, then I see "This coupon has expired" and the total is unchanged.
- Given a coupon with a minimum cart value of ₹1,000, when my cart is ₹999, then the coupon is rejected with the reason.

Good criteria are testable, specific and cover the main negative paths.

## INVEST: a good story is

Independent, Negotiable, Valuable, Estimable, Small, Testable.

## Estimation

- **Story points** measure relative effort and complexity, not hours.
- **Planning poker:** everyone (including QA) estimates; big differences start a discussion.
- Include testing and automation effort in the estimate, not as separate stories.

## Definition of Ready vs Done

| Definition of Ready | Definition of Done |
| --- | --- |
| Story is clear and sized | Code reviewed and merged |
| Acceptance criteria agreed | Acceptance criteria verified |
| Designs and test data available | Automated tests added and green in CI |
| Dependencies known | No open critical or major bugs |
| | Documentation and release notes updated |

## The test pyramid

```text
        /  E2E UI  \        few, slow, test critical journeys
       / API / service \     more, fast, test business rules
      /    Unit tests    \   most, fastest, written by devs
```

Push checks down the pyramid: if a rule can be tested at the API level, do not test every combination through the UI.

## Shift-left habits

- Join refinement and three-amigos sessions (PO, dev, QA)
- Review designs and API contracts before code exists
- Pair with developers on unit and API tests
- Test small changes as soon as they are deployable

## Useful metrics (use with care)

Escaped defects, cycle time, automated test pass rate in CI, flaky test count. Never measure testers by bug count.
