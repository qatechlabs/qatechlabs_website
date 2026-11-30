---
title: "AI Prompt Library for Testers"
description: "25 copy-paste prompts for test design, test data, automation, bug reports and reviews, plus rules for using AI safely at work."
type: "Cheat sheet"
access: "free"
topic: "AI for QA"
---

## Ground rules

- Never paste secrets, customer data or confidential code into a tool your company has not approved.
- Give context: the feature, the user, the constraints, the format you want.
- AI output is a draft. You are responsible for checking every test, value and claim.
- Ask for reasoning ("explain why each case matters") to spot weak suggestions.

## Test design

1. *"You are a senior QA engineer. Here is a user story with acceptance criteria: [paste]. List test scenarios grouped as positive, negative, boundary and edge cases. For each, give a one-line reason it matters."*
2. *"Apply equivalence partitioning and boundary value analysis to this field: [field rules]. Return a table with partition, value, expected result."*
3. *"Create a decision table for these business rules: [rules]. Then list the minimum set of test cases that covers every rule."*
4. *"What could go wrong with this feature from the point of view of a new user, an impatient user, an admin and an attacker? [feature description]"*
5. *"Here are my test cases: [paste]. What important risks are not covered?"*

## Test data

6. *"Generate 20 rows of realistic Indian customer test data as CSV: name, email (use the domain test.com), phone (+91, valid format), city, PIN code. Include 3 invalid rows and mark them."*
7. *"Give me tricky strings to test a 'full name' field: unicode, apostrophes, very long, emoji, scripts, whitespace."*
8. *"Write a SQL script to insert test data for these tables: [schema], covering: [scenarios]. Wrap it in a transaction."*

## Automation

9. *"Convert these manual steps into a Playwright TypeScript test using getByRole locators and web-first assertions: [steps]."*
10. *"Refactor this Selenium Java test into the Page Object Model with a LoginPage class: [code]."*
11. *"This test is flaky in CI with this error: [error + code]. List the likely causes ranked by probability and how to confirm each."*
12. *"Write Rest Assured tests for this endpoint spec: [OpenAPI snippet]. Include status, schema and negative tests."*
13. *"Write a Cucumber feature file in business language for this story: [story]. Avoid UI details. Then give step definitions in Java."*
14. *"Explain this locator and suggest a more stable alternative: [locator + HTML snippet]."*
15. *"Create a GitHub Actions workflow that runs my Playwright tests on push, shards across 4 machines and uploads the HTML report."*

## Bugs and communication

16. *"Turn these rough notes into a clear bug report with title, environment, steps, expected, actual, severity suggestion: [notes]."*
17. *"Rewrite this bug report so it is neutral and easy for a developer to act on: [report]."*
18. *"Summarise these test results for a non-technical manager in 5 bullet points with a go / no-go recommendation: [results]."*
19. *"Draft a test summary report for release [x] from this data: [counts, open bugs, risks]."*

## Review and learning

20. *"Review my Playwright framework structure: [tree + key files]. What would you change for maintainability and parallel runs?"*
21. *"Ask me 10 interview questions on [topic] one at a time, wait for my answer, then score it and show a better answer."*
22. *"Explain [concept: e.g. idempotency, JWT, CORS] to a manual tester with an example from an e-commerce app."*
23. *"Create a 4-week study plan to move from manual testing to Playwright + TypeScript with 1 hour per day."*

## Testing AI features

24. *"I am testing a customer-support chatbot for [domain]. List test categories (accuracy, hallucination, refusal, bias, safety, prompt injection, tone) with 3 example prompts each and the expected behaviour."*
25. *"Here are 20 chatbot answers with the expected answers: [table]. Grade each as correct, partially correct or wrong, and explain."*

## Prompt pattern that works

```text
Role:     You are a [senior QA / SDET / API tester].
Context:  [feature, tech stack, users, constraints]
Task:     [what you want]
Format:   [table / code / bullets / Gherkin]
Quality:  [cover negatives, explain reasoning, ask me questions if unclear]
```
