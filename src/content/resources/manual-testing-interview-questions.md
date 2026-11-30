---
title: "50 Manual Testing Interview Questions with Answers"
description: "The fundamentals interviewers test for freshers and 1 to 4 years experience, answered briefly and clearly."
type: "Question bank"
access: "free"
topic: "Career"
---

## Fundamentals

**1. What is software testing?** Evaluating a product to find defects and check it meets requirements and user needs, giving stakeholders information about quality and risk.

**2. Verification vs validation?** Verification: are we building the product right (reviews, walkthroughs, static). Validation: are we building the right product (executing tests against user needs).

**3. Error, defect, failure?** A human error (mistake) introduces a defect (bug) in the code; when the defect is executed it may cause a failure.

**4. Seven testing principles?** Testing shows presence of defects; exhaustive testing is impossible; early testing saves money; defects cluster; pesticide paradox; testing is context dependent; absence-of-errors fallacy.

**5. QA vs QC?** QA is process-oriented, preventing defects. QC is product-oriented, finding defects.

**6. SDLC vs STLC?** SDLC covers building software end to end. STLC is the testing part: requirement analysis, test planning, test design, environment setup, execution, closure.

**7. What is the V-model?** Each development phase has a matching test phase (requirements ↔ acceptance, design ↔ system/integration, code ↔ unit), planned early.

**8. Static vs dynamic testing?** Static: without running code (reviews, inspections). Dynamic: executing the software.

## Levels and types

**9. Test levels?** Unit, integration, system, acceptance.

**10. Functional vs non-functional?** Functional checks what the system does. Non-functional checks how well (performance, usability, security, compatibility).

**11. Smoke vs sanity?** Smoke: broad, shallow check that a new build is stable enough to test. Sanity: narrow, focused check that a specific fix or feature works.

**12. Regression vs retesting?** Retesting confirms a fixed bug is fixed. Regression checks that changes did not break existing features.

**13. Black, white and grey box?** Black: based on requirements without seeing code. White: based on code structure. Grey: partial knowledge, e.g. using DB or API knowledge in UI tests.

**14. Alpha vs beta testing?** Alpha: internal users at the developer's site. Beta: real users in their environment before general release.

**15. Exploratory vs ad hoc?** Exploratory is structured with charters, time boxes and notes. Ad hoc is informal, unplanned.

**16. What is UAT?** User acceptance testing by business users to confirm the system supports real business processes before go-live.

**17. Monkey vs gorilla testing?** Monkey: random inputs. Gorilla: hammering one module repeatedly.

**18. What is end-to-end testing?** Testing a complete user flow across all integrated systems, like order to payment to delivery notification.

## Test design

**19. Equivalence partitioning?** Divide inputs into groups expected to behave the same and test one value per group.

**20. Boundary value analysis?** Test at and around edges: for age 18 to 60, test 17, 18, 19, 59, 60, 61.

**21. Decision table testing?** Tables of conditions and actions to cover combinations of business rules.

**22. State transition testing?** Test valid and invalid transitions between states, e.g. order: new → paid → shipped → delivered.

**23. Error guessing?** Using experience to guess likely problem areas: empty fields, special characters, double clicks.

**24. Test scenario vs test case?** Scenario: what to test, one line ("verify login"). Test case: detailed steps, data and expected results.

**25. What is an RTM?** Requirement traceability matrix: maps requirements to test cases to show coverage.

**26. What makes a good test case?** Clear title, preconditions, specific data, simple steps, observable expected result, traceable to a requirement, independent.

**27. Positive vs negative testing?** Positive: valid inputs, expected flow. Negative: invalid inputs to check the system handles them gracefully.

## Defects

**28. Bug life cycle?** New → Assigned → Open → Fixed → Retest → Verified → Closed, with branches Rejected, Duplicate, Deferred, Reopened.

**29. Severity vs priority?** Severity: impact on the system (set by QA). Priority: urgency to fix (set by product/lead).

**30. High severity, low priority example?** Crash in a rarely used admin report.

**31. Low severity, high priority example?** Company logo or name wrong on the home page.

**32. What goes in a bug report?** Title, environment, steps, expected, actual, severity, priority, attachments, reproducibility.

**33. Developer says "not a bug". What do you do?** Re-check requirements, reproduce with evidence, discuss with facts; if still unclear, involve the product owner. Stay professional.

**34. What is defect leakage?** Defects found in production that should have been caught in testing. Defect leakage % = production defects / total defects × 100.

**35. What is a defect density?** Defects per size unit, e.g. per module or per 1000 lines of code.

## Agile

**36. Scrum ceremonies?** Sprint planning, daily stand-up, sprint review, retrospective, plus backlog refinement.

**37. Tester's role in Agile?** Clarify acceptance criteria early, test within the sprint, automate regression, collaborate continuously.

**38. What is a user story?** "As a [user], I want [goal], so that [benefit]", with acceptance criteria.

**39. Definition of done?** Agreed checklist for a story to be complete, e.g. code reviewed, tests passed, no open major bugs, documented.

**40. What is a sprint?** A fixed time box (1 to 4 weeks) to deliver a usable increment.

## Practical

**41. How do you test a login page?** Valid login, invalid password, invalid user, empty fields, case sensitivity, password masking, lockout after attempts, remember me, forgot password, session timeout, SQL injection strings, keyboard Enter, browser back after logout.

**42. How do you test a pen?** Ask about requirements first, then functional (writes, ink flow), non-functional (grip, durability, temperature), negative (on wet paper), usability.

**43. What if requirements are missing?** Ask the product owner, use similar features, exploratory testing, document assumptions and get them confirmed.

**44. When do you stop testing?** Exit criteria met: planned tests run, pass rate reached, no critical open bugs, risk accepted, or time and budget reached with risk communicated.

**45. What is a test plan vs test strategy?** Strategy: organisation-level approach. Plan: project or release level scope, approach, schedule, resources, risks.

**46. What is entry and exit criteria?** Conditions to start testing (build deployed, data ready) and to finish (coverage, no criticals).

**47. What is a test harness / test bed?** The environment, tools, data and stubs needed to execute tests.

**48. Compatibility testing?** Checking behaviour across browsers, devices, OS versions and screen sizes.

**49. Which tools have you used?** Answer with real examples: Jira for bugs, TestRail or Zephyr for cases, DevTools for network and console, Postman for APIs, SQL for data checks.

**50. Why should we hire you as a tester?** Show curiosity, attention to detail, communication and examples of bugs you found and how you reported them.
