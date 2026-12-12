---
title: "Generating and reviewing tests with AI"
description: "A repeatable way to get useful test cases and automation code from an AI assistant, and a review checklist that catches the weak tests it tends to write."
track: "AI for QA"
order: 5
minutes: 6
---
## Division of work

AI is fast at producing a first draft and at covering the obvious. It is weak at knowing what matters in *your* product. So the model drafts and you decide. A tester who reviews well gets more from AI than one who prompts well.

## Generating test cases

Give the model the real requirement and ask for techniques by name:

- "Apply equivalence partitioning and boundary value analysis to each input."
- "Build a decision table for these three conditions."
- "List the negative cases and the error message expected for each."
- "What is unclear or missing in this requirement?"

Naming the technique produces structured coverage. Leaving it out produces a list of happy paths.

## Generating automation code

Give the model three things: the test case, an existing test from your project as a style example, and the page's real structure (the HTML, or a session with Playwright MCP). Without the real page, locators are guesses.

State your rules in the prompt or in the project's instructions file: role-based locators, no fixed waits, page objects in a given folder, test data from fixtures.

## The review checklist

Go through every generated test with these questions.

1. **Does it assert something meaningful?** A test that only clicks and never checks an outcome proves nothing.
2. **Would it fail if the feature broke?** Break the feature in your head, or for real, and see.
3. **Is the expected result from the requirement, or copied from current behaviour?** If the model derived the expected value from the application, a bug becomes the "expected" result.
4. **Are the locators stable?** Prefer roles, labels and test ids to long CSS chains and positions.
5. **Is there a hard wait?** Replace `waitForTimeout` with a web-first assertion.
6. **Is it independent?** It must create its own data and not rely on another test running first.
7. **Is it a duplicate?** Models often write five tests that check the same thing with different words.
8. **Was a requirement invented?** Remove anything you cannot trace to a source.

## A quick way to test the tests

Change the application or the expected value on purpose and run the suite. Good tests fail. Tests that still pass were not checking what they claimed. This idea, at scale, is called mutation testing.

## Keep the numbers honest

Fifty generated tests are not better than twelve good ones. Every test you keep must be maintained. Delete freely.

## Try it

Ask an assistant for Playwright tests for a login page. Apply the eight questions to each test and write down how many survive unchanged. Most people find fewer than half do, and that the review took less time than writing them all by hand.

## Common mistakes

- Measuring success by the number of tests generated.
- Letting AI update expected values when a test fails.
- Skipping review because the suite is green.
