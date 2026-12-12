---
title: "MCP servers and Playwright MCP"
description: "What the Model Context Protocol is, how an MCP server gives an AI assistant real tools, and how testers use Playwright MCP to explore an application and draft tests."
track: "AI for QA"
order: 4
minutes: 6
---
## The problem MCP solves

A language model on its own can only produce text. To be useful for testing it must *do* things: open a browser, query a database, read a ticket. Before MCP, every AI tool needed its own custom integration for every system.

The **Model Context Protocol (MCP)** is an open standard, introduced by Anthropic, that fixes this. A system is wrapped once as an **MCP server** that describes the tools it offers. Any assistant that speaks MCP, the **client**, can then use those tools.

A simple way to picture it: MCP is a common plug. Build the plug once and every compatible assistant can connect.

## What a server offers

An MCP server lists **tools**, each with a name, a description and the inputs it accepts, for example `browser_navigate(url)` or `run_query(sql)`. The model reads the descriptions, decides which tool fits and asks for it to be called. The client runs the call and passes the result back to the model. Servers can also expose data to read and ready-made prompts.

## Playwright MCP

**Playwright MCP** is an MCP server from Microsoft that gives an assistant a real browser, driven by Playwright. Its important design choice is that the assistant reads the page as a structured **accessibility snapshot**, that is roles, names and states, instead of guessing from a screenshot. That is the same information good Playwright locators are built on, so what the assistant sees maps directly to `getByRole` and `getByLabel`.

With it, an assistant can open your application, click through a flow, fill forms and report what happened at each step.

## How testers use it

- **Exploration.** "Open the staging site, go through sign-up and tell me every validation message you can trigger."
- **Drafting tests.** After walking a flow in the real browser, the assistant writes a Playwright test using the locators it actually saw.
- **Reproducing bugs.** Give it the steps from a bug report and ask it to confirm and capture what it observes.
- **Fixing locators.** Point it at a failing test and the live page and ask what changed.

## Setting one up

MCP servers are added in the configuration of your AI tool. Each tool documents its own steps, and the Playwright MCP repository on GitHub shows the current configuration for the common clients. Follow those pages instead of a copied snippet, because the options change between versions.

## Safety

An MCP server gives a model real power. Treat it accordingly:

- Connect only servers you trust, from their official source.
- Use test environments and test accounts, never production credentials.
- Keep approval prompts on for actions that change data.
- Remember that a web page can contain text written to mislead the assistant. This is called prompt injection, and it is covered in the lesson on testing AI features.

## Try it

Add Playwright MCP to your assistant, then ask it to open a practice site, log in with a test account and list the elements on the page with their roles. Compare that list with the locators you would have written.

## Common mistakes

- Accepting a generated test without running it several times.
- Letting the assistant explore a production system.
- Expecting MCP to make the model smarter. It gives the model hands, not judgement.
