---
title: "Coding agents"
description: "What an AI coding agent is, how it differs from a chat assistant, how to brief one for test automation work and how to review what it produces."
track: "AI for QA"
order: 3
minutes: 6
---
## Chat assistant versus agent

A chat assistant answers and you copy the code into your project. A **coding agent** works inside the project. It reads files, edits them, runs commands such as `npx playwright test`, reads the output and tries again until the task is done. Claude Code, GitHub Copilot in agent mode and Cursor are examples.

The difference matters because the agent can check its own work. When it writes a test, it can run it, see the failure and fix the locator, which a chat window cannot do.

## The loop an agent runs

1. Read the task and the relevant files.
2. Decide on a step.
3. Use a tool: edit a file, run a command, search the code.
4. Read the result.
5. Repeat until the goal is met or it needs you.

Each step that changes something can ask for your permission. Start with approvals switched on. Relax them only for commands you understand.

## Brief it like a new teammate

A good task description has the same parts you would give a person:

- **Goal:** "Add Playwright tests for the checkout flow."
- **Where things are:** "Page objects are in `src/pages`, tests in `tests/e2e`."
- **Conventions:** "Use role-based locators. No `waitForTimeout`. One assertion topic per test."
- **How to verify:** "Run `npx playwright test tests/e2e/checkout` and make sure it passes three times in a row."
- **Limits:** "Do not change application code. Do not touch the CI workflow."

## Instructions files

Agents read a project file at the start of every session, for example `CLAUDE.md` or `AGENTS.md`. Put the things you would otherwise repeat in every prompt there: how to run the tests, the folder layout, the locator rules, what never to edit. A short, accurate file improves every task that follows.

## Review like a pull request

The agent's output is a contribution from someone fast and occasionally careless. Review it the same way:

- Read the diff. Do not merge what you have not read.
- Ask "what does this test prove?" A test that passes with no meaningful assertion is worse than no test.
- Watch for shortcuts: hard waits, weakened assertions, a skipped test, an expected value changed to match a bug.
- Run the suite yourself.

## Where agents help most in QA

- Turning a manual test case into a first automated draft.
- Converting tests from one framework or pattern to another.
- Finding why a test is flaky by reading traces and logs.
- Writing test data builders, fixtures and small utilities.
- Explaining unfamiliar code before you test it.

## Try it

In a practice repository, ask an agent to add one test for an existing page and to run it. Then deliberately review: find one thing you would change, and ask the agent to change it. That review step is the skill employers pay for.

## Common mistakes

- Giving a huge task in one go. Smaller tasks get better results and are easier to review.
- Letting the agent "fix" a failing test by loosening the assertion.
- Running an agent with full permissions in a repository that holds real credentials.
