---
title: "Prompting with context"
description: "A five-part prompt structure that gets usable test cases, bug reports and automation code, with a worked example and the mistakes that waste the most time."
track: "AI for QA"
order: 2
minutes: 6
---
## Why most prompts fail

"Write test cases for login" gets you twenty generic test cases that fit no real application. The model was not wrong; it was not told anything. The quality of the answer follows the quality of the context you give.

## The five parts of a working prompt

1. **Role and goal.** Who the answer is for and what it is for. "You are helping a QA engineer prepare regression tests for a banking web app."
2. **Context.** The actual requirement, acceptance criteria, an API response, the page's HTML, an existing test for style. Paste the real thing.
3. **Task.** One clear instruction. "Write test cases for the acceptance criteria below."
4. **Constraints.** What to include and leave out. "Cover negative and boundary cases. Do not invent requirements. If something is unclear, list it as a question."
5. **Output format.** A table with named columns, Gherkin, a TypeScript file. Say exactly what you want back.

## A worked example

> You are helping a QA engineer test a money transfer feature.
>
> Acceptance criteria:
> - The amount must be between ₹1 and ₹1,00,000.
> - The user cannot transfer more than the available balance.
> - A transfer above ₹50,000 needs an OTP.
>
> Task: write test cases for these criteria.
>
> Constraints: use boundary value analysis for the amount. Include negative cases. Do not assume any rule that is not listed; put open questions in a separate list.
>
> Output: a table with columns ID, Title, Steps, Test data, Expected result.

The answer to this prompt will contain ₹0, ₹1, ₹1,00,000 and ₹1,00,001, the ₹50,000 and ₹50,001 OTP boundary, and a list of questions such as "Is the limit per transfer or per day?". Those questions are often the most valuable part.

## Techniques worth knowing

- **Few-shot prompting.** Show one or two examples of the output you want. The model copies the pattern, including your naming style.
- **Ask for questions first.** "Before you write anything, ask me what you need to know." This surfaces missing requirements.
- **One task per prompt.** Test cases in one prompt, automation code in the next. Long mixed prompts give mixed results.
- **Iterate.** Treat the first answer as a draft. "Remove the duplicates. Add cases for a session that times out mid-transfer."

## Keep private data out

Do not paste customer data, passwords, tokens or anything your company treats as confidential into a public AI tool. Use masked or synthetic data, and follow your company's policy on which tools are approved.

## Try it

Take one user story from your current sprint. Write the lazy one-line prompt and save the answer. Then write the five-part prompt with the real acceptance criteria and compare. Count how many test cases from each you would actually keep.

## Common mistakes

- Describing the requirement from memory when you could paste it.
- Accepting invented requirements. If the model added a rule, it guessed.
- No output format, then spending ten minutes reformatting the answer by hand.
