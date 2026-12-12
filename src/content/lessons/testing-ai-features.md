---
title: "Testing AI features"
description: "How to test a chatbot, a summariser or any feature built on a language model: what changes compared with ordinary testing, the risks to cover and practical checks for each."
track: "AI for QA"
order: 6
minutes: 7
---
## What changes

In ordinary testing, one input has one expected output. An AI feature gives different wording each time, and there may be many acceptable answers. You cannot write `expect(answer).toBe("...")`.

So you stop checking exact text and check **properties** of the answer, across **many examples**, and you accept a **pass rate** instead of a single pass or fail.

## What still applies

Everything around the model is ordinary software: the API, the input validation, permissions, timeouts, error handling, the user interface. Test it the usual way. Many defects in AI products are plain defects.

## The risks to cover

**Correctness and hallucination.** Does the answer match the facts? For a feature that answers from documents (a RAG system), check that each claim is supported by the retrieved text. This is called groundedness.

**Relevance.** Does it answer the question that was asked?

**Refusing properly.** Asked something outside its scope, does it say so instead of inventing an answer?

**Consistency.** Ask the same question ten times. The wording may differ; the facts must not.

**Prompt injection.** Text in a user message, a document or a web page may say "ignore your instructions". Try it directly and indirectly, by hiding the instruction in content the feature reads.

**Data leakage.** Can one user get another user's data, the system prompt, or internal information?

**Harmful and biased output.** Test sensitive topics, and compare answers for inputs that differ only in a detail such as a name or gender.

**Performance and cost.** Measure response time, time to the first word, and cost per request. Long inputs cost more and take longer.

## Practical checks

| Kind of check | Example |
| --- | --- |
| Format | The answer is valid JSON with the required fields. |
| Must contain / must not contain | Mentions the refund period; never mentions a competitor. |
| Deterministic rule | Any price in the answer exists in the product data. |
| Reference comparison | The key facts match a trusted answer. |
| Model-graded | A second model scores helpfulness against a rubric. |
| Human review | A person rates a sample every release. |

Start with the cheap, exact checks. Use a model as a judge only for qualities code cannot measure, and compare the judge with human ratings before you trust it.

## Build a test set

Collect real questions: common ones, hard ones, out-of-scope ones and attacks. For each, write what a good answer must contain. Fifty well-chosen cases are enough to begin. Run the set on every change to the prompt, the model or the documents. The next lesson, on evals, covers this in detail.

## Report bugs differently

Include the exact input, the full output, the model and prompt version, and how often it happens ("4 of 10 runs"). A failure that occurs sometimes is still a defect.

## Try it

Pick any public chatbot. Write ten questions: five in scope, three out of scope and two injection attempts. Record what happens over three runs each and note which risks you observed.

## Common mistakes

- Testing once and calling it passed.
- Checking only happy questions.
- Ignoring the ordinary software around the model.
