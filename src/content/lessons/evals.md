---
title: "Evals"
description: "Evals are the regression suite of an AI feature. How to build a dataset, choose graders, set a threshold and run evals in CI so a prompt or model change cannot quietly make things worse."
track: "AI for QA"
order: 7
minutes: 6
---
## What an eval is

An **eval** is a repeatable test for an AI feature. It has three parts:

1. a **dataset** of inputs,
2. a **grader** that scores each output,
3. a **threshold** that decides whether the run passes.

If you know regression testing, you already understand the purpose. Every change to a prompt, a model version or the source documents can improve some answers and break others. Evals show you which.

## Build the dataset

Start small and real.

- Take questions from actual users, support tickets or logs.
- Add edge cases: very long input, another language, ambiguous wording.
- Add out-of-scope questions and attack attempts.
- For each case, write the expected facts or the scoring notes.

A curated set with trusted expectations is often called a **golden dataset**. Thirty to fifty cases are enough to start. Add a case every time a real failure is found, exactly as you would add a regression test after a bug.

## Choose graders, cheapest first

**Code-based graders** are exact and free: valid JSON, contains a required phrase, does not contain a forbidden one, a number matches the database, length within a limit.

**Model-based graders**, often called LLM as a judge, use a model to score what code cannot: is the answer supported by the source text, is it helpful, is the tone right. Give the judge a clear rubric and ask for a score with a reason.

**Human graders** are the reference. Have people rate a sample, and compare the model judge with them. If they disagree often, fix the rubric before trusting the judge.

## Handle variation

Outputs differ between runs, so:

- run each case more than once when the result matters,
- report a pass *rate*, not one pass or fail,
- set a threshold, for example "at least 90% of cases pass, and no case in the safety group fails".

## Common metrics

| Metric | Question it answers |
| --- | --- |
| Accuracy | Did the answer match the expected facts? |
| Groundedness | Is every claim supported by the retrieved documents? |
| Relevance | Did it answer what was asked? |
| Refusal rate | Did it decline out-of-scope and harmful requests? |
| Latency and cost | How long did it take and what did it cost? |

## Run them in CI

Treat evals like any test suite. Keep the dataset in the repository, run it on every pull request that changes a prompt or model setting, and fail the build below the threshold. Open-source tools such as promptfoo, DeepEval and Ragas provide the runner and common graders. Check their own documentation for current usage.

## Read the failures

A score is a summary. Always open the failed cases and read the actual outputs. Patterns in the failures tell you what to fix, and sometimes they show that the expectation or the grader was wrong.

## Try it

Write ten question and expected-fact pairs for any assistant you can call. Grade by hand first. Then automate the two easiest checks in code. You have built your first eval.

## Common mistakes

- A dataset of only easy cases, which always passes and proves nothing.
- Trusting a model judge that was never compared with people.
- Changing the dataset and the prompt in the same change, so the scores cannot be compared.
