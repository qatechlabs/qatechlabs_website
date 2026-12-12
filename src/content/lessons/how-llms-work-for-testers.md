---
title: "How LLMs work, for testers"
description: "What a large language model actually does, in tester's terms, and the four behaviours that follow from it: hallucination, variation, context limits and a knowledge cut-off."
track: "AI for QA"
order: 1
minutes: 6
---
## The one idea

A large language model (LLM) does one thing: given some text, it predicts the next small piece of text, called a token. It repeats that prediction, token after token, until the answer is complete. Everything else you see, such as answering questions, writing Playwright tests or summarising a bug report, comes from that single ability trained on an enormous amount of text and code.

That has a consequence every tester should keep in mind. The model produces what is *likely* to come next. Likely and true are usually the same thing. Sometimes they are not.

## Four behaviours you will meet

**1. Hallucination.** The model can state something false in a confident tone: a method that does not exist, a wrong version number, a made-up requirement. It is not lying; it is predicting plausible text. Your job is to verify. Run the code, open the documentation, check the requirement.

**2. Variation.** Ask the same question twice and you may get two different answers. A setting called temperature controls how much variety is allowed. For test work you usually want a low value, and even then small differences remain. This is why AI features cannot be tested by comparing the output with one exact string.

**3. A context window.** The model can only consider a limited amount of text at once: your instructions, any files you attach and its own answer. This limit is the context window, measured in tokens. What does not fit is simply not seen. If an assistant "forgets" a rule you gave it an hour ago, the rule has probably left the window.

**4. A knowledge cut-off.** The model learned from data up to a certain date. It does not know about a release from last month unless you give it the release notes or it has a tool to look them up.

## What the model sees when you chat

A request is made of parts:

- a **system prompt**, written by the product's developers, that sets the role and the rules
- the **conversation so far**
- any **documents or tool results** added to the conversation
- your **latest message**

The model has no memory outside this. It does not remember yesterday's conversation unless the product stores it and puts it back into the context.

## What this means for your work

| Behaviour | What you do about it |
| --- | --- |
| Hallucination | Treat every answer as a draft. Verify before you rely on it. |
| Variation | Check properties of the answer, not exact wording. Run important checks several times. |
| Context window | Give the model the relevant file or requirement, not the whole project. |
| Knowledge cut-off | Paste current documentation when the topic is recent. |

## Try it

Ask an assistant: "Which Playwright method waits for a network response, and what does it return?" Then open the Playwright documentation and check each claim. Note which parts were right, which were outdated and which were invented. Ten minutes of this teaches more about hallucination than any definition.

## Common mistakes

- Trusting code because it looks tidy. Tidy and correct are different things.
- Pasting an entire repository and expecting the model to find the important part.
- Assuming the model "knows" your application. It only knows what is in the context.
